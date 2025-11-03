import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { render } from '@react-email/render';
import type { Job } from 'bullmq';
import { NetOfficeIntegrationStatus, TaskStatuses, type User, UserProjectRole } from 'database';
import { MailService } from 'mail';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import {
  type IHubSpotDealOwnersRepository,
  IHubSpotDealOwnersRepositoryToken
} from 'src/modules/hubspot/storage/repositories/interfaces/IHubSpotDealOwnersRepository';
import {
  type IHubSpotDealQuotesRepository,
  IHubSpotDealQuotesRepositoryToken
} from 'src/modules/hubspot/storage/repositories/interfaces/IHubspotDealQuotesRepository';
import {
  type IPaymentMethodsRepository,
  IPaymentMethodsRepositoryToken
} from 'src/modules/paymentMethods/storage/repositories/PaymentMethodsRepository';
import type { IPendenciesRepository } from 'src/modules/pendencies/repositories/pendency.repository.interface';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import {
  type IProjectCommercialsRepository,
  IProjectCommercialsRepositoryToken
} from 'src/modules/projects/repositories/IProjectCommercialsRepository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import {
  type ISquadsRepository,
  ISquadsRepositoryToken
} from 'src/modules/squads/storage/repositories/SquadsRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import {
  type IUserProjectsRepository,
  IUserProjectsRepositoryToken
} from 'src/modules/users/repositories/UserProjectsRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { StorageService } from 'storage';
import { ShareProjectToUser } from 'transactional';
import {
  type INetOfficeIntegrationsRepository,
  INetOfficeIntegrationsRepositoryToken
} from '../../storage/repositories';
import type { IServiceLoteNetOfficeService } from './IServiceLoteNetOffice.service';

@Injectable()
export class ServiceLoteNetOfficeService implements IServiceLoteNetOfficeService {
  private job: Job;

  constructor(
    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,

    @Inject(INetOfficeIntegrationsRepositoryToken)
    private readonly netOfficeIntegrationsRepository: INetOfficeIntegrationsRepository,

    @Inject('IScopeRepository')
    private readonly scopesRepository: IScopeRepository,

    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository,

    @Inject(ISquadsRepositoryToken)
    private readonly squadsRepository: ISquadsRepository,

    @Inject(IPaymentMethodsRepositoryToken)
    private readonly paymentMethodsRepository: IPaymentMethodsRepository,

    @Inject(IHubSpotDealOwnersRepositoryToken)
    private readonly hubSpotDealOwnersRepository: IHubSpotDealOwnersRepository,

    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject(IUserProjectsRepositoryToken)
    private readonly userProjectsRepository: IUserProjectsRepository,

    @Inject(IProjectCommercialsRepositoryToken)
    private readonly projectCommercialsRepository: IProjectCommercialsRepository,

    @Inject(IHubSpotDealQuotesRepositoryToken)
    private readonly hubSpotDealQuotesRepository: IHubSpotDealQuotesRepository,

    @Inject('IPendenciesRepository')
    private pendenciesRepository: IPendenciesRepository,

    @Inject(MailService)
    private readonly mailService: MailService,

    @Inject(JwtService)
    private readonly jwtService: JwtService,

    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  private async createCustomerNetOffice(customer: IServiceLoteNetOfficeService.Customer) {
    this.job.log('[INFO] 📦 Iniciando criação de cliente a partir do NetOffice...');

    const document = this.netOfficeService.standardizeCNPJ(customer.taxid);

    this.job.log(`[INFO] 🔍 CNPJ validado: ${document}`);

    this.job.log(
      `[INFO] 🔎 Buscando dados da empresa no NetOffice (externalId = ${customer.id})...`
    );
    const company = await this.netOfficeService.getCompanyById(customer.id.toString());

    this.job.log(
      `[INFO] 🏗️ Criando registro de empresa no banco (nome = "${customer.companyName}")...`
    );
    const created = await this.companiesRepository.create({
      document,
      name: customer.companyName,
      netofficeIntegration: false,
      externalId: customer.id.toString(),
      createdAt: new Date(company.data_cadastro),
      updatedAt: new Date(company.data_cadastro)
    });

    this.job.log(
      `[SUCCESS] ✅ Empresa criada com sucesso (id = ${created.idNav}, nome = ${created.name})`
    );

    return created;
  }

  private async createProjectNetOffice(
    companyId: number,
    project: IServiceLoteNetOfficeService.Project
  ) {
    this.job.log('[INFO] 📦 Iniciando criação de projeto a partir do NetOffice...');
    this.job.log(
      `[INFO] 🏗️ Criando projeto (externalId = ${project.id}, nome = "${project.name}")...`
    );
    let squad = null;
    if (
      project.commercialData.financialData.squad &&
      project.commercialData.financialData.squadLeader
    ) {
      squad = await this.squadsRepository.findByNameAndLeader({
        name: project.commercialData.financialData.squad,
        leader: project.commercialData.financialData.squadLeader
      });
    }

    const paymentMethod = await this.paymentMethodsRepository.findByTitle(
      project.commercialData.paymentMethod
    );

    const created = await this.projectRepository.create({
      companyId,
      pending: true,
      squadId: squad?.id,
      title: project.name,
      status: EProjectStatus.OPENING,
      externalId: project.id.toString(),
      paymentMethodId: paymentMethod.id,
      comercialTicketNumber: project.code
    });

    this.job.log(
      `[SUCCESS] ✅ Projeto criado com sucesso (id = ${created.idNav}, nome = ${created.title})`
    );

    await this.createUserProject(created, project.commercialData.externalId.toString());

    await this.createProjectCommercial(project, created.id);

    return created;
  }

  private async createScopes(
    projectId: number,
    items: IServiceLoteNetOfficeService.Deliberation[]
  ) {
    this.job.log(`[INFO] 🛠️ Iniciando criação de scopes para o projeto ID=${projectId}`);

    for await (const item of items) {
      this.job.log(`[INFO] 📦 Verificando scope "${item.description}" (externalId=${item.id})`);

      let scope = await this.scopesRepository.findByExternalId(item.id.toString());

      if (!scope) {
        this.job.log(`[INFO] ✨ Scope não encontrado, criando novo scope "${item.description}"`);
        scope = await this.scopesRepository.create({
          projectId: projectId,
          title: item.description,
          externalId: item.id.toString()
        });
        this.job.log(`[SUCCESS] ✅ Scope criado com ID=${scope.id}`);
      } else {
        this.job.log(`[INFO] 🔄 Scope já existente (ID=${scope.id})`);
      }

      for await (const service of item.services) {
        this.job.log(`[INFO] 🔍 Verificando tarefa "${service.title}" (externalId=${service.id})`);

        const taskAlreadyExists = await this.taskRepository.findByExternalId(service.id.toString());

        if (taskAlreadyExists) {
          this.job.log(
            `[WARN] ⚠️ Tarefa já existente, ignorando criação (externalId=${service.id})`
          );
          continue;
        }

        const task = await this.taskRepository.create({
          title: service.title,
          scopeId: scope.id,
          protocoled: new Date(),
          status: TaskStatuses.OPEN,
          description: service.description,
          externalId: service.id.toString(),
          operationalTicket: service.id.toString(),
          stepFlow: EProjectStatus.OPENING,
          serviceTitle: service.description,
          serviceUF: service.state,
          serviceCity: this.formatRegexAccents(service.city)
        });

        this.job.log(`[SUCCESS] ✅ Tarefa criada com ID=${task.id} e título "${task.title}"`);

        await this.createTaskPendency(task.id);
      }
    }

    this.job.log(
      `[INFO] 🎉 Finalizado o processo de criação de scopes para o projeto ID=${projectId}`
    );
  }

  private async createUserProject(project: Project, externalId: string) {
    const hubSpotDealOwners =
      await this.hubSpotDealOwnersRepository.findAllByExternalId(externalId);

    for await (const hubSpotDealOwner of hubSpotDealOwners) {
      const user = await this.usersRepository.findOrCreateUserByEmail(
        hubSpotDealOwner.ownerEmail,
        hubSpotDealOwner.ownerName
      );

      await this.userProjectsRepository.create({
        userId: user.id,
        projectId: project.id,
        role: UserProjectRole.OWNER
      });

      const token = await this.generateToken(user, false);

      const decodedToken = await this.decodeToken(`Bearer ${token}`);
      const expirationDate = new Date(decodedToken.exp * 1000);

      await this.usersRepository.update(user.idNav, {
        magicHash: token,
        magicExpiration: expirationDate
      });

      const { WEB_URL } = process.env;

      const to = [{ email: user.email, type: 'to' }];

      const html = await render(
        ShareProjectToUser({
          name: user.name,
          projectName: project.title,
          message: 'A2 Digital compartilhou um projeto com você.',
          link: `${WEB_URL}/auth/authenticate?token=${token}&projectId=${project.idNav}`
        }),
        { pretty: true }
      );

      await this.mailService.send({
        html,
        to,
        subject: 'Compartilhamento de projeto - A2 Digital',
        text: undefined
      });
    }
  }

  private formatRegexAccents(data: string) {
    return data
      .replace(/[aáàäâã]/gi, 'a')
      .replace(/[eéëèêẽ]/gi, 'e')
      .replace(/[iíïìĩî]/gi, 'i')
      .replace(/[oóöòõô]/gi, 'o')
      .replace(/[uüúùũû]/gi, 'u')
      .replace(/[cç]/gi, 'c')
      .replace(/[nñ]/gi, 'n')
      .toLocaleUpperCase()
      .trim();
  }

  private async createProjectCommercial(
    params: IServiceLoteNetOfficeService.Project,
    projectId: number
  ) {
    if (params.commercialData.email && params.commercialData.name) {
      const [hubSpotDealQuote, user] = await Promise.all([
        this.hubSpotDealQuotesRepository.findAllByExternalId(
          params.commercialData.externalId.toString()
        ),
        this.usersRepository.findOrCreateA2UserByEmail(
          params.commercialData.email,
          params.commercialData.name
        )
      ]);

      if (hubSpotDealQuote && user) {
        await this.projectCommercialsRepository.create({
          ownerId: user.id,
          projectId: projectId,
          dealQuoteId: hubSpotDealQuote.id
        });
      }
    }
  }

  private async createTaskPendency(taskId: number) {
    this.job.log(`🟡 [PENDENCY] Iniciando criação de pendência para TaskID=${taskId}`);

    await this.pendenciesRepository.create({
      taskId,
      status: TaskStatuses.OPEN
    });

    this.job.log(
      `✅ [PENDENCY] Pendência criada com status [${TaskStatuses.OPEN}] para TaskID=${taskId}`
    );
  }

  public async execute(
    job: IServiceLoteNetOfficeService.Params
  ): Promise<IServiceLoteNetOfficeService.Result> {
    this.job = job;

    const item = this.job.data as IServiceLoteNetOfficeService.Project;

    try {
      this.job.log('[INFO] 🚀 Iniciando execução do job de criação de cliente...');
      const createdCustomer = await this.createCustomerNetOffice(item.customer);

      this.job.log('[INFO] 🚀 Iniciando execução do job de criação de projeto...');
      const createdProject = await this.createProjectNetOffice(createdCustomer.id, item);

      await this.createScopes(createdProject.id, item.commercialData.financialData.deliberations);

      this.job.log(
        `[📑 DEBUG] Deliberações recebidas: ${item.commercialData.financialData.deliberations.length}`
      );

      this.job.log(
        `[SUCCESS] 🎉 Job finalizado com sucesso (empresa = ${createdCustomer.name}, projeto = ${createdProject.title})`
      );
    } catch (error) {
      this.job.log('[ERROR] ❌ Ocorreu um erro durante a execução do job');
      this.job.log(`[INFO] 🔎 Buscando integração vinculada ao evento (eventId = ${item.id})...`);

      const integration = await this.netOfficeIntegrationsRepository.findByEventId(
        item.id.toString()
      );

      if (!integration) {
        this.job.log(`[WARN] ⚠️ Nenhuma integração encontrada para eventId = ${item.id}`);
      } else {
        this.job.log(
          `[INFO] 📝 Atualizando status da integração para FAILED (integrationId = ${integration.id})...`
        );

        await this.netOfficeIntegrationsRepository.updateIntegrationStatus({
          id: integration.id,
          errorMessage: error.message,
          status: NetOfficeIntegrationStatus.FAILED
        });

        this.job.log('[SUCCESS] ✅ Status da integração atualizado para FAILED');
      }

      this.job.log(`[ERROR] ❌ Falha durante execução do job: ${error.message}`);
      console.error(error);

      throw error;
    }
  }

  private async generateToken(user: User, isAuthenticated: boolean): Promise<string> {
    const payload = {
      sub: user.idNav,
      email: user.email,
      type: user.type,
      role: user.role,
      isAuthenticated
    };

    try {
      const token = this.jwtService.sign(payload, { expiresIn: '5 days' });

      return token;
    } catch (error) {
      throw new BadRequestException(`Error generating token: ${error.message}`);
    }
  }

  private async decodeToken(token: string) {
    const [bearer, jwtToken] = token.split(' ');

    if (bearer !== 'Bearer' || !jwtToken) {
      throw new BadRequestException('Invalid token');
    }

    try {
      const decodedToken = this.jwtService.verify(jwtToken);

      return decodedToken;
    } catch (error) {
      throw new BadRequestException(`Error decoding token: ${error.message}`);
    }
  }
}
