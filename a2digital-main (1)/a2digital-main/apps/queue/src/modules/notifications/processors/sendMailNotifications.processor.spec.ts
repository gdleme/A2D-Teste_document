import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { NotificationsService } from '../services/NotificationsService/implementations/NotificationsService';
import { SendMailNotificationsProcessor } from './SendMailNotificationsProcessor';

describe('SendMailNotificationsProcessor', () => {
  let processor: SendMailNotificationsProcessor;
  const mockNotificationsService = {
    sendUnsentNotifications: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SendMailNotificationsProcessor,
        {
          provide: NotificationsService,
          useValue: mockNotificationsService
        }
      ]
    }).compile();

    processor = module.get<SendMailNotificationsProcessor>(SendMailNotificationsProcessor);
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

    mockNotificationsService.sendUnsentNotifications.mockResolvedValue(void 0);

    await processor.process(mockJobData);

    expect(mockNotificationsService.sendUnsentNotifications).toHaveBeenCalledTimes(1);
    expect(mockNotificationsService.sendUnsentNotifications).toHaveBeenCalledWith();
  });
});
