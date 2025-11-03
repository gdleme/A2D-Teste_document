import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { TicketNetOfficeJob } from '../../jobs';
import { TicketNetOfficeConnectorProcessor } from './ticketNetOfficeConnector.processor';

describe('TicketNetOfficeConnectorProcessor', () => {
  let processor: TicketNetOfficeConnectorProcessor;
  const mockTicketJob = {
    executeJob: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TicketNetOfficeConnectorProcessor,
        {
          provide: TicketNetOfficeJob,
          useValue: mockTicketJob
        }
      ]
    }).compile();

    processor = module.get<TicketNetOfficeConnectorProcessor>(TicketNetOfficeConnectorProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should activate the ticket connector', async () => {
    mockTicketJob.executeJob.mockResolvedValue({});

    await processor.process({} as Job);

    expect(mockTicketJob.executeJob).toHaveBeenCalled();
    expect(mockTicketJob.executeJob).toHaveBeenCalledWith();
  });
});
