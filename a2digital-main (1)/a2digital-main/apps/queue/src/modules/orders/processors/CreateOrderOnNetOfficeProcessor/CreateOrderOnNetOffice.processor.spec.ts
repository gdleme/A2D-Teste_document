import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { OrderService } from '../../services';
import { CreateOrderOnNetOfficeProcessor } from './CreateOrderOnNetOffice.processor';

describe('CreateOrderOnNetOfficeProcessor', () => {
  let processor: CreateOrderOnNetOfficeProcessor;
  const mockOrderService = {
    createOrderOnNetOffice: jest.fn(),
    createOrderOnNetOfficeConnector: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateOrderOnNetOfficeProcessor,
        {
          provide: OrderService,
          useValue: mockOrderService
        }
      ]
    }).compile();

    processor = module.get<CreateOrderOnNetOfficeProcessor>(CreateOrderOnNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create order on NetOffice', async () => {
    const mockJobData = {
      data: {
        orderId: 'any_order_id'
      }
    } as Job;

    await processor.process(mockJobData);

    expect(mockOrderService.createOrderOnNetOffice).toHaveBeenCalledWith(mockJobData.data.orderId);
  });

  it('process › should trigger the create order on NetOffice queue', async () => {
    await processor.process({ data: {} } as Job);

    expect(mockOrderService.createOrderOnNetOfficeConnector).toHaveBeenCalled();
  });
});
