import { EventEmitter2 } from '@nestjs/event-emitter';
import { Test, type TestingModule } from '@nestjs/testing';
import type { INotificationsService } from '../../services/NotificationsService/interfaces/INotificationsService';
import { NotificationsController } from './NotificationsController';

describe('NotificationsController (redis)', () => {
  let notificationsController: NotificationsController;
  let notificationsService: INotificationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationsController],
      providers: [
        {
          provide: 'INotificationsService',
          useValue: {
            parseTestNotification: jest.fn(),
            parseTaskStatusChanged: jest.fn(),
            parseNewService: jest.fn(),
            parseCompanyPriceTableExpired: jest.fn(),
            parsePendencyTaskCreation: jest.fn(),
            parseUploadDocumentsA2: jest.fn(),
            parseUploadDocumentsCustomer: jest.fn(),
            parseUserCreation: jest.fn()
          }
        },
        EventEmitter2
      ]
    }).compile();

    notificationsController = module.get<NotificationsController>(NotificationsController);
    notificationsService = module.get<INotificationsService>('INotificationsService');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('handleTest', () => {
    it('should call parseTestNotification with correct data', async () => {
      const testData = { hello: 'world' };

      await notificationsController.handleTest(testData);

      expect(notificationsService.parseTestNotification).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseTestNotification).toHaveBeenCalledWith(testData);
    });
  });

  describe('handleTaskStatusChanged', () => {
    it('should call parseTaskStatusChanged with correct data', async () => {
      const taskData = { taskId: '123', oldStatus: 'OPEN', newStatus: 'IN_PROGRESS' };

      await notificationsController.handleTaskStatusChanged(taskData);

      expect(notificationsService.parseTaskStatusChanged).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseTaskStatusChanged).toHaveBeenCalledWith(taskData);
    });
  });

  describe('handleNewService', () => {
    it('should call parseNewService with correct data for defined services', async () => {
      const serviceData = {
        user: {
          name: 'John Doe',
          email: 'johndoe@example.com',
          company: {
            name: 'Acme Inc',
            externalId: '123'
          }
        },
        ticketId: '456',
        service: {
          title: 'test service',
          externalId: '789',
          serviceItems: [
            {
              title: 'item 1',
              externalId: '123'
            }
          ]
        },
        totalFees: 100,
        totalCosts: 20,
        total: 120
      };

      await notificationsController.handleNewService(serviceData);

      expect(notificationsService.parseNewService).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseNewService).toHaveBeenCalledWith(serviceData);
    });

    it('should call parseNewService with correct data for other services', async () => {
      const serviceData = {
        user: {
          name: 'John Doe',
          email: 'johndoe@example.com',
          company: {
            name: 'Acme Inc',
            externalId: '123'
          }
        },
        ticketId: '456',
        description: 'test description',
        cityName: 'any_city'
      };

      await notificationsController.handleNewService(serviceData);

      expect(notificationsService.parseNewService).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseNewService).toHaveBeenCalledWith(serviceData);
    });
  });

  describe('handleCompanyPriceTableExpired', () => {
    it('should call parseCompanyPriceTableExpired with correct data', async () => {
      const data = {
        companyName: 'Example Company',
        companyExternalId: '123',
        expiredAt: new Date()
      };

      await notificationsController.handleCompanyPriceTableExpired(data);

      expect(notificationsService.parseCompanyPriceTableExpired).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseCompanyPriceTableExpired).toHaveBeenCalledWith(data);
    });
  });

  describe('handleTaskPendencyCreation', () => {
    it('should call parsePendencyTaskCreation with correct data', async () => {
      const data = {
        taskPendencyId: 123
      };

      await notificationsController.handleTaskPendencyCreation(data);

      expect(notificationsService.parsePendencyTaskCreation).toHaveBeenCalledTimes(1);
      expect(notificationsService.parsePendencyTaskCreation).toHaveBeenCalledWith(data);
    });
  });

  describe('handleUploadDocumentsA2', () => {
    it('should call parseUploadDocumentsA2 with correct data', async () => {
      const data = {
        projectId: '123',
        operationalTicket: 'ticket-123'
      };

      await notificationsController.handleUploadDocumentsA2(data);

      expect(notificationsService.parseUploadDocumentsA2).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseUploadDocumentsA2).toHaveBeenCalledWith(data);
    });
  });

  describe('handleUploadDocumentsCustomer', () => {
    it('should call parseUploadDocumentsCustomer with correct data', async () => {
      const data = {
        responsibleEmail: 'jonhdoe@example.com',
        operationalTicket: 'ticket-123'
      };

      await notificationsController.handleUploadDocumentsCustomer(data);

      expect(notificationsService.parseUploadDocumentsCustomer).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseUploadDocumentsCustomer).toHaveBeenCalledWith(data);
    });
  });

  describe('handleUserCreation', () => {
    it('should call parseUserCreation with correct data', async () => {
      const data = {
        email: 'any_user_email@email.com'
      };

      await notificationsController.handleUserCreation(data);

      expect(notificationsService.parseUserCreation).toHaveBeenCalledTimes(1);
      expect(notificationsService.parseUserCreation).toHaveBeenCalledWith(data);
    });
  });
});
