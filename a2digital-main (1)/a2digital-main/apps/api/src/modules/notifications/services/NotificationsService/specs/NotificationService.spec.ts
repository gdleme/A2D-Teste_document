import type { EventEmitter2 } from '@nestjs/event-emitter';
import type { ClientProxy } from '@nestjs/microservices';
import { type Notification, ProjectStatus, Roles, UserTypes } from 'database';
import { format } from 'date-fns';
import ptLocale from 'date-fns/locale/pt-BR';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartment } from 'src/modules/companies/entities/CompanyDepartment.entity';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeCompanyDepartmentProjectsRepository } from 'src/modules/companies/repositories/CompanyDepartmentProjectsRepository/fakes/FakeCompanyDepartmentProjects.repository';
import type { CreateNotificationDTO } from 'src/modules/notifications/storage/dto';
import { FakeNotificationsRepository } from 'src/modules/notifications/storage/repositories/fakes/FakeNotifications.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { Task } from 'src/modules/tasks/entities/Task';
import type { TaskPendency } from 'src/modules/tasks/entities/TaskPendency';
import { FakeTaskDocumentsRepository } from 'src/modules/tasks/repositories/TaskDocumentsRepository/fake/FakeTaskDocumentsRepository';
import { FakeTaskPendenciesRepository } from 'src/modules/tasks/repositories/TaskPendenciesRepository/fakes/FakeTaskPendenciesRepository';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type { User } from 'src/modules/users/entities/User.entity';
import type { UserDepartment } from 'src/modules/users/entities/UserDepartment.entity';
import { TranslateRole } from 'src/modules/users/enums/Roles.enum';
import { FakeUserProjectsRepository } from 'src/modules/users/repositories/UserProjectsRepository/fakes/FakeUserProjects.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { NotificationsService } from '../implementations/NotificationsService';

describe('NotificationsService', () => {
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeNotificationsRepository: FakeNotificationsRepository;
  let fakeTaskRepository: FakeTaskRepository;
  let fakeTaskPendenciesRepository: FakeTaskPendenciesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeUserProjectsRepository: FakeUserProjectsRepository;
  let fakeScopeRepository: FakeScopeRepository;
  let fakeTaskDocumentsRepository: FakeTaskDocumentsRepository;
  let fakeCompanyDepartmentProjectsRepository: FakeCompanyDepartmentProjectsRepository;
  let clientMock: ClientProxy;
  let eventEmitterMock: EventEmitter2;

  let company: Company;
  let user: User;
  let userNotification: Notification;
  let currentDate: Date;

  let notificationService: NotificationsService;

  beforeEach(async () => {
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeNotificationsRepository = new FakeNotificationsRepository();
    fakeScopeRepository = new FakeScopeRepository();
    fakeUserProjectsRepository = new FakeUserProjectsRepository();
    fakeTaskRepository = new FakeTaskRepository(
      fakeUsersRepository,
      fakeCompaniesRepository,
      fakeScopeRepository,
      fakeProjectRepository,
      fakeUserProjectsRepository
    );
    fakeTaskPendenciesRepository = new FakeTaskPendenciesRepository();
    fakeTaskPendenciesRepository = new FakeTaskPendenciesRepository();
    fakeTaskDocumentsRepository = new FakeTaskDocumentsRepository();
    fakeCompanyDepartmentProjectsRepository = new FakeCompanyDepartmentProjectsRepository();
    fakeProjectRepository = new FakeProjectRepository(
      fakeCompaniesRepository,
      fakeUsersRepository,
      fakeScopeRepository,
      fakeTaskRepository,
      fakeTaskPendenciesRepository,
      fakeTaskDocumentsRepository,
      fakeCompanyDepartmentProjectsRepository,
      fakeUserProjectsRepository
    );

    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    eventEmitterMock = {
      emit: jest.fn()
    } as unknown as EventEmitter2;

    notificationService = new NotificationsService(
      fakeNotificationsRepository,
      clientMock,
      fakeUsersRepository,
      fakeTaskRepository,
      fakeTaskPendenciesRepository,
      fakeProjectRepository,
      eventEmitterMock
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    user = await fakeUsersRepository.create({
      name: 'any_user_name',
      companyId: company.id,
      email: 'any_user_email',
      type: UserTypes.CUSTOMER,
      role: Roles.ADMIN
    });

    userNotification = await fakeNotificationsRepository.createNotification({
      title: 'any_title',
      content: 'any_content',
      destination: user.email
    });

    currentDate = new Date();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createNotification', () => {
    it('should be able to create notification', async () => {
      const notificationData: CreateNotificationDTO = {
        title: 'test',
        content: 'test content',
        destination: user.email
      };

      const notification = await notificationService.createNotification(notificationData);

      expect(notification).toStrictEqual(
        expect.objectContaining({
          title: notificationData.title,
          content: notificationData.content,
          destination: notificationData.destination
        })
      );
      expect(eventEmitterMock.emit).toHaveBeenCalledWith(
        `notification-to-${notificationData.destination}`,
        notification
      );
      expect(eventEmitterMock.emit).toHaveBeenCalledTimes(1);
    });
  });

  describe('testEvent', () => {
    it('should emit a test event', async () => {
      await notificationService.testEvent();

      expect(clientMock.emit).toHaveBeenCalledWith('test', { hello: 'world' });
      expect(clientMock.emit).toHaveBeenCalledTimes(1);
    });
  });

  describe('findByDestination', () => {
    it('should be able to find notifications by recipient', async () => {
      const notifications = await notificationService.findByDestination(user.email);

      expect(notifications).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            title: userNotification.title,
            content: userNotification.content,
            destination: userNotification.destination
          })
        ])
      );
    });
  });

  describe('parseTestNotification', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const data = {
        hello: 'test'
      };

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseTestNotification(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Hello',
        content: data.hello,
        destination: 'contato@prte.com.br'
      });
    });
  });

  describe('parseTaskStatusChanged', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const taskData: Task = {
        id: 1,
        idNav: '1',
        title: 'test',
        description: 'test description',
        externalId: '123',
        status: 'OPEN',
        operationalTicket: '012674',
        protocol: '456',
        protocoled: null,
        assignedTo: user.id,
        scopeId: 1,
        institutionId: null,
        parentTaskId: null,
        estimatedAt: null,
        stepFlow: ProjectStatus.OPENING,
        serviceCity: '',
        serviceTitle: '',
        serviceUF: '',
        createdAt: currentDate,
        updatedAt: currentDate,
        serviceTitle: '',
        serviceCity: '',
        serviceUF: ''
      };
      await fakeTaskRepository.create(taskData);

      const data = {
        taskId: '1',
        oldStatus: 'OPEN',
        newStatus: 'IN_PROGRESS'
      };

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseTaskStatusChanged(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Mudança de status',
        content: `A tarefa ${taskData.operationalTicket} mudou de status de ${data.oldStatus} para ${data.newStatus}.`,
        destination: user.email
      });
    });
  });

  describe('parseNewService', () => {
    it('should call the function to create notification with the correct parameters for defined services', async () => {
      const data = {
        user: {
          name: user.name,
          email: user.email,
          company: {
            name: company.name,
            externalId: company.externalId
          }
        },
        ticketId: '123',
        service: {
          title: 'test',
          externalId: '456',
          serviceItems: [
            {
              title: 'test service',
              externalId: '789'
            }
          ]
        },
        totalFees: 100,
        totalCosts: 20,
        total: 120
      };

      const expectedContentRegex = new RegExp(
        'Alô Departamento Comercial![\\s\\S]*' +
          'Solicitação importante enviada para a equipe A2 Digital.[\\s\\S]*' +
          'É necessário o retorno ao cliente em até 24 horas após o recebimento.[\\s\\S]*' +
          `Pedido Ticket Comercial #${data.ticketId}[\\s\\S]*` +
          `Cliente: \\[ ${data.user.company.externalId} - ${data.user.company.name} \\][\\s\\S]*` +
          `Usuário: \\[ ${data.user.name} - ${data.user.email} \\][\\s\\S]*` +
          `Escopo: \\[ ${data.service.externalId} - ${data.service.title} \\][\\s\\S]*` +
          `Tarefa: \\[ ${data.service.serviceItems[0].externalId} - ${data.service.serviceItems[0].title} \\][\\s\\S]*` +
          `Sub-total: Honorários - R\\$ ${data.totalFees} \/ Custas - R\\$ ${data.totalCosts}[\\s\\S]*` +
          `Total: R\\$ ${data.total}[\\s\\S]*` +
          'Atenciosamente,[\\s\\S]*' +
          'Equipe A2 Digital.'
      );

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseNewService(data);

      expect(createNotificationSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Abertura de Ticket Comercial - A2 Digital',
          content: expect.stringMatching(expectedContentRegex),
          destination: process.env.RNF_57_EMAIL_TO
        })
      );
    });

    it('should call the function to create notification with the correct parameters for other services', async () => {
      const data = {
        user: {
          name: user.name,
          email: user.email,
          company: {
            name: company.name,
            externalId: company.externalId
          }
        },
        ticketId: '123',
        description: 'test',
        cityName: 'any_city'
      };

      const expectedContentRegex = new RegExp(
        'Alô Departamento Comercial![\\s\\S]*' +
          'Solicitação importante enviada para a equipe A2 Digital.[\\s\\S]*' +
          'É necessário o retorno ao cliente em até 24 horas após o recebimento.[\\s\\S]*' +
          `Pedido Ticket Comercial #${data.ticketId}[\\s\\S]*` +
          `Cliente: \\[ ${data.user.company.externalId} - ${data.user.company.name} \\][\\s\\S]*` +
          `Usuário: \\[ ${data.user.name} - ${data.user.email} \\][\\s\\S]*` +
          `Descrição da solicitação: ${data.description}[\\s\\S]*` +
          `Cidade: ${data.cityName}[\\s\\S]*` +
          'Atenciosamente,[\\s\\S]*' +
          'Equipe A2 Digital.'
      );

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseNewService(data);

      expect(createNotificationSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Abertura de Ticket Comercial - A2 Digital',
          content: expect.stringMatching(expectedContentRegex),
          destination: process.env.RNF_57_EMAIL_TO
        })
      );
    });
  });

  describe('parseCompanyPriceTableExpired', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const data = {
        companyName: company.name,
        companyExternalId: company.externalId,
        expiredAt: currentDate
      };

      const formatDate = format(new Date(data.expiredAt), 'dd/MM/yyyy HH:mm:ss', {
        locale: ptLocale
      });

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseCompanyPriceTableExpired(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Expiração de tabela de preços',
        content: `A tabela de valores do cliente ${data.companyExternalId} - ${data.companyName} irá expirar em ${formatDate}.`,
        destination: process.env.RF_25_EMAIL_TO
      });
    });
  });

  describe('parsePendencyTaskCreation', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const operationalTicket = '012674';
      const data = {
        taskPendencyId: 123
      };

      jest.spyOn(fakeTaskPendenciesRepository, 'findByTaskPendencyId').mockResolvedValue({
        id: 1,
        idNav: '1',
        title: 'test',
        externalId: '123',
        taskId: 1,
        task: {
          id: 1,
          idNav: '1',
          title: 'test',
          description: 'test description',
          externalId: '123',
          status: 'OPEN',
          operationalTicket,
          protocol: '456',
          protocoled: null,
          assignedTo: null,
          scopeId: 1,
          scope: {
            id: 1,
            idNav: '1',
            title: 'test',
            externalId: '123',
            projectId: 1,
            project: {
              id: 1,
              idNav: '1',
              title: 'test',
              externalId: '456',
              companyId: company.id,
              comercialTicketNumber: '123',
              status: 'OPENING',
              pending: false,
              estimatedAt: null,
              userProjects: [
                {
                  id: 1,
                  idNav: '1',
                  projectId: 1,
                  userId: user.id,
                  user,
                  createdAt: currentDate,
                  updatedAt: currentDate
                } as UserProject
              ],
              companyDepartmentProjects: [],
              createdAt: currentDate,
              updatedAt: currentDate
            } as Project,
            createdAt: currentDate,
            updatedAt: currentDate
          } as Scope,
          institutionId: null,
          parentTaskId: null,
          createdAt: currentDate,
          updatedAt: currentDate
        } as Task,
        issueAt: currentDate,
        createdAt: currentDate,
        updatedAt: currentDate
      } as TaskPendency);

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parsePendencyTaskCreation(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Pendência no pedido',
        content: `Há pendência no seu pedido (#${operationalTicket}). Para continuidade é preciso que seja solucionada.`,
        destination: user.email
      });
    });
  });

  describe('parseUploadDocumentsA2', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const data = {
        projectId: '1234',
        operationalTicket: '123456'
      };

      jest.spyOn(fakeProjectRepository, 'findById').mockResolvedValue({
        id: 1,
        idNav: '1',
        title: 'test',
        externalId: '456',
        companyId: company.id,
        comercialTicketNumber: '123',
        status: 'OPENING',
        pending: false,
        estimatedAt: null,
        userProjects: [
          {
            id: 1,
            idNav: '1',
            projectId: 1,
            userId: user.id,
            user,
            createdAt: currentDate,
            updatedAt: currentDate
          } as UserProject
        ],
        companyDepartmentProjects: [],
        createdAt: currentDate,
        updatedAt: currentDate
      });

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseUploadDocumentsA2(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Documento disponibilizado',
        content: `Verifique o seu pedido (#${data.operationalTicket}) um novo documento foi disponibilizado.`,
        destination: user.email
      });
    });
  });

  describe('filterUsersInProject', () => {
    it('should correctly extract emails from user projects and company department projects', () => {
      const userProjects: UserProject[] = [
        { user: { email: 'user1@example.com' } as User } as UserProject,
        { user: { email: 'user2@example.com' } as User } as UserProject,
        { user: { email: 'user3@example.com' } as User } as UserProject
      ];

      const companyDepartmentProjects: CompanyDepartmentProject[] = [
        {
          companyDepartment: {
            userDepartments: [
              { user: { email: 'user1@example.com' } as User } as UserDepartment,
              { user: { email: 'user4@example.com' } as User } as UserDepartment
            ]
          } as CompanyDepartment
        } as CompanyDepartmentProject,
        {
          companyDepartment: {
            userDepartments: [{ user: { email: 'user3@example.com' } as User } as UserDepartment]
          } as CompanyDepartment
        } as CompanyDepartmentProject
      ];

      const expectedEmails = [
        { email: 'user1@example.com' },
        { email: 'user2@example.com' },
        { email: 'user3@example.com' },
        { email: 'user4@example.com' }
      ];

      const result = notificationService.filterUsersInProject(
        userProjects,
        companyDepartmentProjects
      );

      expect(result).toEqual(expectedEmails);
    });
  });

  describe('parseUploadDocumentsCustomer', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const data = {
        responsibleEmail: 'jonhdoe@example.com',
        operationalTicket: '123456'
      };

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseUploadDocumentsCustomer(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Documento disponibilizado',
        content: `Verifique o pedido (#${data.operationalTicket}). O cliente fez upload de um novo documento.`,
        destination: data.responsibleEmail
      });
    });
  });

  describe('parseUserCreation', () => {
    it('should call the function to create notification with the correct parameters', async () => {
      const data = { email: user.email };

      const expectedContentRegex = new RegExp(
        `Saudações, ${user.name}![\\s\\S]*` +
          `Você foi cadastrado na plataforma A2 Digital como ${TranslateRole(user.role).toLowerCase()}[\\s\\S]*` +
          `da organização ${company.name} para acompanhamento de pedidos na A2 Soluções Inteligentes.[\\s\\S]*` +
          `Para acessar a plataforma, entre no endereço ${process.env.WEB_URL},[\\s\\S]*` +
          `e informe seu email de cadastro. O link de acesso será enviado e tem validade de ${process.env.JWT_EXPIRATION}.[\\s\\S]*` +
          'Cordialmente,[\\s\\S]*' +
          'Equipe A2 Digital.'
      );

      const createNotificationSpy = jest.spyOn(
        NotificationsService.prototype,
        'createNotification'
      );

      await notificationService.parseUserCreation(data);

      expect(createNotificationSpy).toHaveBeenCalledWith({
        title: 'Boas-vindas à A2 Digital',
        content: expect.stringMatching(expectedContentRegex),
        destination: data.email
      });
    });
  });
});
