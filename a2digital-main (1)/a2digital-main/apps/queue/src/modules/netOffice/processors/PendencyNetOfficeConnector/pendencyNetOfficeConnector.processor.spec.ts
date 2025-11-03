import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { PendencyNetOfficeJob } from '../../jobs';
import { PendencyNetOfficeConnectorProcessor } from './pendencyNetOfficeConnector.processor';

describe('PendencyNetOfficeConnectorProcessor', () => {
  let processor: PendencyNetOfficeConnectorProcessor;
  const mockPendencyJob = {
    executeJob: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PendencyNetOfficeConnectorProcessor,
        {
          provide: PendencyNetOfficeJob,
          useValue: mockPendencyJob
        }
      ]
    }).compile();

    processor = module.get<PendencyNetOfficeConnectorProcessor>(
      PendencyNetOfficeConnectorProcessor
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should activate the pendency connector', async () => {
    mockPendencyJob.executeJob.mockResolvedValue({});

    await processor.process({} as Job);

    expect(mockPendencyJob.executeJob).toHaveBeenCalled();
    expect(mockPendencyJob.executeJob).toHaveBeenCalledWith();
  });
});
