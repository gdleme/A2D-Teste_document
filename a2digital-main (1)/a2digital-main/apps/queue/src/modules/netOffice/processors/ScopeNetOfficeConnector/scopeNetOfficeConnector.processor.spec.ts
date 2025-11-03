import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { ScopeNetOfficeJob } from '../../jobs';
import { ScopeNetOfficeConnectorProcessor } from './scopeNetOfficeConnector.processor';

describe('ScopeNetOfficeConnectorProcessor', () => {
  let processor: ScopeNetOfficeConnectorProcessor;
  const mockScopeJob = {
    executeJob: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ScopeNetOfficeConnectorProcessor,
        {
          provide: ScopeNetOfficeJob,
          useValue: mockScopeJob
        }
      ]
    }).compile();

    processor = module.get<ScopeNetOfficeConnectorProcessor>(ScopeNetOfficeConnectorProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should activate the scope connector', async () => {
    mockScopeJob.executeJob.mockResolvedValue({});

    await processor.process({} as Job);

    expect(mockScopeJob.executeJob).toHaveBeenCalled();
    expect(mockScopeJob.executeJob).toHaveBeenCalledWith();
  });
});
