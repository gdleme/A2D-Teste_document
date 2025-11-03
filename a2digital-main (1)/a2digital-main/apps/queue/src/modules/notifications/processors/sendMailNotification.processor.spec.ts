import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { NotificationsService } from '../services/NotificationsService/implementations/NotificationsService';
import { SendMailNotificationProcessor } from './SendMailNotificationProcessor';

describe('SendMailNotificationProcessor', () => {
  let processor: SendMailNotificationProcessor;
  const mockNotificationsService = {
    sendUnsentNotification: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SendMailNotificationProcessor,
        {
          provide: NotificationsService,
          useValue: mockNotificationsService
        }
      ]
    }).compile();

    processor = module.get<SendMailNotificationProcessor>(SendMailNotificationProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should send unsent notification', async () => {
    const mockJobData = {
      data: {
        title: 'company_price_table_expired'
      }
    } as Job;

    mockNotificationsService.sendUnsentNotification.mockResolvedValue(void 0);

    await processor.process(mockJobData);

    expect(mockNotificationsService.sendUnsentNotification).toHaveBeenCalledTimes(1);
    expect(mockNotificationsService.sendUnsentNotification).toHaveBeenCalledWith(mockJobData.data);
  });
});
