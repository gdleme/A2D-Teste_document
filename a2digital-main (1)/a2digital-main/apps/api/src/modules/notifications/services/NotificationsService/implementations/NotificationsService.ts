import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { JwtService } from '@nestjs/jwt';
import type { ClientProxy } from '@nestjs/microservices';
import { render } from '@react-email/render';
import type { Notification, User } from 'database';
import { format } from 'date-fns';
import ptLocale from 'date-fns/locale/pt-BR';
import { MailService } from 'mail';
import type { ITokenPayloadDTO } from 'src/modules/auth/dtos';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import type {
  CreateNotificationDTO,
  newServiceNotificationsData
} from 'src/modules/notifications/storage/dto';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { ITaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/ITaskPendenciesRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { TranslateRole } from 'src/modules/users/enums/Roles.enum';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { ShareCompaniesProjectsToUser, ShareProjectToUser, Welcome } from 'transactional';
import type { INotificationsRepository } from '../../../storage/repositories/interfaces/INotificationsRepository';
import type { INotificationsService } from '../interfaces/INotificationsService';

@Injectable()
export class NotificationsService implements INotificationsService {
  constructor(
    @Inject('INotificationsRepository')
    private readonly notificationsRepository: INotificationsRepository,
    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy,
    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository,
    @Inject('ITaskPendenciesRepository')
    private taskPendenciesRepository: ITaskPendenciesRepository,
    @Inject('IProjectRepository')
    private projectRepository: IProjectRepository,
    @Inject(EventEmitter2)
    private eventEmitter: EventEmitter2,
    @Inject(MailService)
    private readonly mailService: MailService,
    @Inject(JwtService)
    private readonly jwtService: JwtService
  ) {}

  public async findByDestination(destination: string): Promise<any> {
    return this.notificationsRepository.findNotificationByDestination(destination);
  }

  public async createNotification(data: CreateNotificationDTO): Promise<Notification> {
    const notification = await this.notificationsRepository.createNotification(data);
    this.eventEmitter.emit(`notification-to-${data.destination}`, notification);
    return notification;
  }

  public async testEvent() {
    this.client.emit('test', { hello: 'world' });
  }

  public async parseTestNotification(data: { hello: string }) {
    const newNotification = {
      destination: 'contato@prte.com.br',
      content: data.hello,
      title: 'Hello'
    };
    await this.createNotification(newNotification);
  }

  public async parseTaskStatusChanged(_data: {
    taskId: string;
    oldStatus: string;
    newStatus: string;
  }) {
    // const task = await this.taskRepository.findByIdNav(data.taskId);
    // const users = await this.usersRepository.findUsersByTaskId(data.taskId);
    // users.forEach(async (user) => {
    //   const newNotification = {
    //     destination: user.email,
    //     content: `A tarefa ${task.operationalTicket} mudou de status de ${data.oldStatus} para ${data.newStatus}.`,
    //     title: 'Mudança de status'
    //   };
    //   await this.createNotification(newNotification);
    // });
  }

  public async parseNewService(data: newServiceNotificationsData) {
    const currentDate = new Date();
    const formatDate = format(currentDate, 'dd/MM/yyyy HH:mm:ss', { locale: ptLocale });

    let content = `
    <h3>Alô Departamento Comercial!</h3>
    <p>Solicitação importante enviada para a equipe A2 Digital.</p>
    <p>É necessário o retorno ao cliente em até 24 horas após o recebimento.</p>
    <p>Pedido Ticket Comercial #${data.ticketId}</p>
    <p>Data: ${formatDate}</p>
    <p>Cliente: [ ${data.user.company.externalId} - ${data.user.company.name} ]</p>
    <p>Usuário: [ ${data.user.name} - ${data.user.email} ]</p>`;

    if (data.service) {
      content += `
        <p>Escopo: [ ${data.service.externalId ? data.service.externalId : 'Título'} - ${data.service.title} ]</p>`;

      const taskHtml = data.service.serviceItems
        .map((item) => {
          return `<p>Tarefa: [ ${item.externalId} - ${item.title} ]</p>`;
        })
        .join('');

      content += taskHtml;

      content += `
      <p>Sub-total: Honorários - R$ ${data.totalFees} / Custas - R$ ${data.totalCosts}</p>
      <p>Total: R$ ${data.total}</p>`;
    } else {
      content += `
        <p>Descrição da solicitação: ${data.description}</p>
        <p>Cidade: ${data.cityName}</p>`;
    }

    content += `
      <br/>
      <p>Atenciosamente,</p>
      <p>Equipe A2 Digital.</p>`;

    const newNotification: CreateNotificationDTO = {
      title: 'Abertura de Ticket Comercial - A2 Digital',
      content,
      destination: process.env.RNF_57_EMAIL_TO
    };

    await this.createNotification(newNotification);
  }

  public async parseCompanyPriceTableExpired(data: {
    companyName: string;
    companyExternalId: string;
    expiredAt: Date;
  }) {
    const formatDate = format(new Date(data.expiredAt), 'dd/MM/yyyy HH:mm:ss', {
      locale: ptLocale
    });

    const newNotification = {
      destination: process.env.RF_25_EMAIL_TO,
      content: `A tabela de valores do cliente ${data.companyExternalId} - ${data.companyName} irá expirar em ${formatDate}.`,
      title: 'Expiração de tabela de preços'
    };

    await this.createNotification(newNotification);
  }

  public async parsePendencyTaskCreation(data: { taskPendencyId: number }) {
    const pendency = await this.taskPendenciesRepository.findByTaskPendencyId(data.taskPendencyId);

    const users = this.filterUsersInProject(
      pendency?.task?.scope?.project?.userProjects,
      pendency?.task?.scope?.project?.companyDepartmentProjects
    );

    for (const user of users) {
      const newNotification = {
        destination: user.email,
        content: `Há pendência no seu pedido (#${pendency.task.operationalTicket}). Para continuidade é preciso que seja solucionada.`,
        title: 'Pendência no pedido'
      };

      await this.createNotification(newNotification);
    }
  }

  public async parseUploadDocumentsA2(data: { projectId: string; operationalTicket: string }) {
    const project = await this.projectRepository.findByIdNav(data.projectId);

    const users = this.filterUsersInProject(
      project?.userProjects,
      project?.companyDepartmentProjects
    );

    for (const user of users) {
      const newNotification = {
        destination: user.email,
        content: `Verifique o seu pedido (#${data.operationalTicket}) um novo documento foi disponibilizado.`,
        title: 'Documento disponibilizado'
      };

      await this.createNotification(newNotification);
    }
  }

  public filterUsersInProject(
    userProjects: UserProject[],
    companyDepartmentProjects: CompanyDepartmentProject[]
  ): { email: string }[] {
    const usersInProjects = userProjects.map((userProject) => ({
      email: userProject.user.email
    }));

    const usersDepartmentProject = companyDepartmentProjects.map((item) =>
      item.companyDepartment?.userDepartments?.map((userDepartment) => ({
        email: userDepartment?.user?.email
      }))
    );

    const allUsers = [...usersInProjects, ...usersDepartmentProject.flat()];

    const users = Array.from(new Set(allUsers.map(({ email }) => email))).map((email) => ({
      email
    }));

    return users;
  }

  public async parseUploadDocumentsCustomer(data: {
    responsibleEmail: string;
    operationalTicket: string;
  }) {
    const newNotification = {
      destination: data.responsibleEmail,
      content: `Verifique o pedido (#${data.operationalTicket}). O cliente fez upload de um novo documento.`,
      title: 'Documento disponibilizado'
    };

    await this.createNotification(newNotification);
  }

  public async parseUserCreation(data: { email: string }) {
    const user = await this.usersRepository.findUserByEmail(data.email);

    const token = await this.generateToken(user, false);

    const decodedToken = await this.decodeToken(`Bearer ${token}`);
    const expirationDate = new Date(decodedToken.exp * 1000);

    await this.usersRepository.update(user.idNav, {
      magicHash: token,
      magicExpiration: expirationDate
    });

    const content = `
    <h3>Saudações, ${user.name}!</h3>
    <p>Você foi cadastrado na plataforma A2 Digital como ${TranslateRole(user.role).toLowerCase()} 
    da organização ${user?.company?.name} para acompanhamento de pedidos na A2 Soluções Inteligentes.</p>
    <p>Para acessar a plataforma, entre no endereço ${process.env.WEB_URL}, 
    e informe seu email de cadastro. O link de acesso será enviado e tem validade de 5 dias.</p>
    <p>Cordialmente,</p>
    <p>Equipe A2 Digital.</p>`;

    const newNotification = {
      destination: user.email,
      content,
      title: 'Boas-vindas à A2 Digital'
    };

    const to = [
      {
        email: user.email,
        type: 'to'
      }
    ];

    const { WEB_URL } = process.env;

    const html = await render(
      Welcome({
        company: user.company?.name,
        fullName: user.name,
        link: `${WEB_URL}/auth/authenticate?token=${token}`
      }),
      { pretty: true }
    );

    await this.createNotification(newNotification);
    await this.mailService.send({ html, to, subject: 'Boas Vindas - A2 Digital', text: undefined });
  }

  public async parseProjectSharedByUser(data: {
    email: string;
    message: string;
    projectId: string;
    projectName: string;
  }) {
    const user = await this.usersRepository.findUserByEmail(data.email);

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
        message: data.message,
        projectName: data.projectName,
        link: `${WEB_URL}/auth/authenticate?token=${token}&projectId=${data.projectId}`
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

  public async parseCompaniesProjectsSharedByUser(data: {
    name: string;
    email: string;
    message: string;
    companies: { idNav: string; name: string }[];
  }) {
    const user = await this.usersRepository.findUserByEmail(data.email);

    const token = await this.generateToken(user, false);

    const decodedToken = await this.decodeToken(`Bearer ${token}`);
    const expirationDate = new Date(decodedToken.exp * 1000);

    await this.usersRepository.update(user.idNav, {
      magicHash: token,
      magicExpiration: expirationDate
    });

    const { WEB_URL } = process.env;

    const to = [{ email: user.email, type: 'to' }];

    const companyIds = data.companies.map((c) => c.idNav);

    const html = await render(
      ShareCompaniesProjectsToUser({
        name: user.name,
        message: data.message,
        companyNames: data.companies.map((c) => c.name),
        link:
          `${WEB_URL}/auth/authenticate?token=${token}` +
          companyIds.map((id) => `&companyId=${id}`).join('')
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

  private async decodeToken(token: string): Promise<ITokenPayloadDTO> {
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
