import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { InjectQueue } from '@nestjs/bullmq';
import {
  BadRequestException,
  Body,
  Controller,
  Inject,
  NotFoundException,
  Post
} from '@nestjs/common';
import type { Queue } from 'bullmq';
import { isAfter, isEqual, isValid, parseISO } from 'date-fns';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';
import type { IPendenciesRepository } from 'src/modules/pendencies/repositories/pendency.repository.interface';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { formatRegexAccents, removeAllTags } from 'src/shared/utils/string.utils';
import type { IParamsCompany, IParamsProject } from '../dtos';
import { ScopeNetOfficeService, TicketNetOfficeService } from '../services';
import { PendencyNetOfficeService } from '../services/PendencyService/pendencyNetOffice.service';

@Controller('netoffice')
export class NetOfficeConnectorController {
  constructor(
    @Inject(TicketNetOfficeService)
    private readonly ticketService: TicketNetOfficeService,
    @Inject(PendencyNetOfficeService)
    private readonly pendencyService: PendencyNetOfficeService,
    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,
    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,
    @Inject('IScopeRepository')
    private readonly scopeRepository: IScopeRepository,
    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository,
    @Inject('IInstitutionsRepository')
    private readonly institutionsRepository: IInstitutionsRepository,
    @Inject('IPendenciesRepository')
    private readonly pendenciesRepository: IPendenciesRepository,
    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService,
    @InjectQueue('CreateCompanyNetOffice') private readonly createCompanyNetOfficeQueue: Queue,
    @InjectQueue('UpdateCompanyNetOffice') private readonly updateCompanyNetOfficeQueue: Queue,
    @InjectQueue('CreateProjectNetOffice') private readonly createProjectNetOfficeQueue: Queue,
    @InjectQueue('UpdateProjectNetOffice') private readonly updateProjectNetOfficeQueue: Queue,
    @InjectQueue('CreateScopeNetOffice') private readonly createScopeNetOfficeQueue: Queue,
    @InjectQueue('UpdateScopeNetOffice') private readonly updateScopeNetOfficeQueue: Queue,
    @InjectQueue('CreateTicketNetOffice') private readonly createTicketNetOfficeQueue: Queue,
    @InjectQueue('UpdateTicketNetOffice') private readonly updateTicketNetOfficeQueue: Queue,
    @InjectQueue('CreateInstitutionNetOffice')
    private readonly createInstitutionNetOfficeQueue: Queue,
    @InjectQueue('CreatePendencyNetOffice') private readonly createPendencyNetOfficeQueue: Queue,
    @InjectQueue('UpdatePendencyNetOffice') private readonly updatePendencyNetOfficeQueue: Queue
  ) {}

  @Post('companies')
  async processCompany(@Body() params: IParamsCompany) {
    const companies = await this.netOfficeService.getCompanies(params);

    for (const item of companies) {
      const company = await this.companiesRepository.findByExternalId(item.id);

      const data = {
        id: item.id,
        companyName: item.nome,
        taxid: item.documento,
        type: item.tipo,
        address: {
          city: item.cidade,
          state: item.estado,
          number: item.endereco_numero,
          address: item.endereco_principal,
          district: item.bairro,
          complement: item.endereco_complemento,
          postalCode: item.cep
        }
      };

      if (!company) {
        await this.createCompanyNetOfficeQueue.add('CreateCompanyNetOffice', data);
      } else if (company.name !== item.nome || company.document !== item.documento) {
        await this.updateCompanyNetOfficeQueue.add('UpdateCompanyNetOffice', data);
      }
    }

    return { message: 'Specific company added to the queue' };
  }

  @Post('projects')
  async processProject(@Body() params: IParamsProject) {
    const projects = await this.netOfficeService.getProjects(params);

    if (!projects) {
      return;
    }

    const dateParseISO = parseISO(process.env.DATE_OF_GET_PROJECTS);
    const date = isValid(dateParseISO) ? new Date(dateParseISO) : new Date();

    for await (const item of projects) {
      if (!item.titulo) continue;

      const data = {
        id: item.id,
        code: item.cod_ref,
        name: item.titulo,
        netsuiteId: item['erp_id'],
        customer: {
          id: item.cliente_id,
          companyName: item.cliente_nome
        }
      };

      const projectCreatedAt = new Date(item.data_criacao);

      if (isAfter(projectCreatedAt, date) || isEqual(projectCreatedAt, date)) {
        const existingProject = await this.projectRepository.findByExternalId(item.id);
        if (!existingProject) {
          await this.createProjectNetOfficeQueue.add('CreateProjectNetOffice', data);
        } else if (
          existingProject.title !== item.titulo ||
          existingProject.company.externalId !== item.cliente_id ||
          (!!item.cod_ref && existingProject.comercialTicketNumber !== item.cod_ref)
        ) {
          await this.updateProjectNetOfficeQueue.add('UpdateProjectNetOffice', data);
        }
      }
    }

    return { message: 'Specific project added to the queue' };
  }

  @Post('business')
  async processScope(@Body() params: { projectId: string }) {
    const project = await this.projectRepository.findByExternalId(params.projectId);

    if (!project) {
      throw new NotFoundException(`Project with externalId = ${params.projectId} not found`);
    }

    const tickets = await this.netOfficeService.getTickets({ relacaoId: params.projectId });

    if (!tickets) {
      return {
        message: `No tickets found for project with id = ${params.projectId}`
      };
    }

    for await (const ticket of tickets) {
      if (ticket.conexoes_origem_negocio) {
        await Promise.all(
          ticket.conexoes_origem_negocio.map(async (business) => {
            const scope = await this.netOfficeService.getBusiness(business);

            if (!scope) return;

            for (const item of scope.itens) {
              if (item.pai === '0') {
                const existingScope = await this.scopeRepository.findByExternalId(item.id);

                if (!existingScope) {
                  await this.createScopeNetOfficeQueue.add('CreateScopeNetOffice', {
                    item,
                    projectId: project.id
                  });
                } else if (existingScope.title !== item.produto) {
                  await this.updateScopeNetOfficeQueue.add('UpdateScopeNetOffice', {
                    item,
                    scopeId: existingScope.idNav
                  });
                }
              }
            }
          })
        );
      }
    }

    return { message: 'Scopes from specific project added to the queue' };
  }

  @Post('tickets')
  async processTask(@Body() params: { scopeId: string }) {
    const existingScope = await this.scopeRepository.findByExternalId(params.scopeId);

    if (!existingScope) {
      return {
        message: `Scope with externalId = ${params.scopeId} not found`
      };
    }

    const tickets = await this.netOfficeService.getTickets({
      relacaoId: existingScope.project?.externalId
    });

    if (!tickets) {
      return {
        message: `No tickets found for project with id = ${existingScope.project?.externalId}`
      };
    }

    for (const ticket of tickets) {
      if (ticket.conexoes_origem_negocio) {
        await Promise.all(
          ticket.conexoes_origem_negocio.map(async (business) => {
            const scope = await this.netOfficeService.getBusiness(business);

            if (!scope) return;

            for (const item of scope.itens) {
              if (item.pai !== '0' && item.pai === existingScope.externalId) {
                const netOfficeTask = await this.netOfficeService.getTickets({
                  canalAberturaId: item.id
                });

                if (!netOfficeTask) return;

                const task = netOfficeTask[0];

                const data = {
                  id: task.id,
                  title: task.assunto,
                  category: task.categoria_assunto,
                  operationalStatus: task.status,
                  taskStatus: task.campos_adicionais['2000'],
                  squad: null,
                  squadLeader: null,
                  desiredDate: null,
                  code: null,
                  descrition: task.campos_adicionais['1243'],
                  state: task.campos_adicionais['1244'],
                  city: task.campos_adicionais['80'],
                  financialStatus: task.campos_adicionais['1865'],
                  isBillingAllowed: task.campos_adicionais['1321'],
                  value: null,
                  billed: null,
                  pendingBilling: null,
                  increase: null,
                  discount: null,
                  balance: null,
                  fees: null
                };

                const existingTask = await this.taskRepository.findByExternalId(data.id);

                if (!existingTask) {
                  await this.createTicketNetOfficeQueue.add('CreateTicketNetOffice', {
                    task: data,
                    scopeId: existingScope.id
                  });
                } else {
                  await this.updateTicketNetOfficeQueue.add('UpdateTicketNetOffice', {
                    task: data,
                    scopeId: existingScope.id
                  });
                }
              }
            }
          })
        );
      }
    }

    return { message: 'Tasks from specific scope added to the queue' };
  }

  @Post('institutions')
  async processInstitution() {
    const lastTicket = await this.netOfficeService.getTickets({ limit: '1' });
    const quantity = Number(lastTicket[0].id);
    const interval = 100;

    for (let limit = 0; limit <= quantity; limit = limit + interval) {
      const queryParam = `${limit},${interval}`;

      const tickets = await this.netOfficeService.getTickets({
        limit: queryParam
      });

      if (!tickets || tickets.length === 0 || tickets[limit] === undefined) {
        return;
      }

      for (const ticket of tickets) {
        if (!ticket.fluxo_titulo) {
          return;
        }

        const existingInstitution = await this.institutionsRepository.findByTitle(
          ticket.fluxo_titulo
        );

        if (!existingInstitution) {
          await this.createInstitutionNetOfficeQueue.add('CreateInstitutionNetOffice', {
            title: ticket.fluxo_titulo
          });
        }
      }
    }

    return { message: 'Institutions added to the queue' };
  }

  @Post('tasks-pendencies')
  async processTaskPendencies() {
    const tasks = await this.taskRepository.findAll();

    for (const task of tasks) {
      const taskPendencies = await this.netOfficeService.getPendencies(task.externalId);

      for (const taskPendency of taskPendencies.data) {
        if (formatRegexAccents(taskPendency.ca_527).toLowerCase() === 'protocolo') {
          await this.taskRepository.update(task.idNav, {
            protocol: taskPendency.ca_526,
            protocoled: new Date(taskPendency.ca_525)
          });
        } else if (formatRegexAccents(taskPendency.ca_527).toLowerCase() === 'pendencia') {
          const pendency = await this.pendenciesRepository.findByExternalId(taskPendency.id);

          if (pendency) {
            if (pendency.title === taskPendency.ca_526) {
              return;
            }

            await this.updatePendencyNetOfficeQueue.add('UpdatePendencyNetOffice', {
              item: taskPendency
            });
          } else {
            await this.createPendencyNetOfficeQueue.add('CreatePendencyNetOffice', {
              item: taskPendency
            });
          }
        }
      }
    }
  }
}
