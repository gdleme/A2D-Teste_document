import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { ProjectNetOfficeJob } from '../../jobs';
import { ProjectNetOfficeConnectorProcessor } from './projectNetOfficeConnector.processor';

describe('ProjectNetOfficeConnectorProcessor', () => {
  let processor: ProjectNetOfficeConnectorProcessor;
  const mockProjectJob = {
    executeJob: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectNetOfficeConnectorProcessor,
        {
          provide: ProjectNetOfficeJob,
          useValue: mockProjectJob
        }
      ]
    }).compile();

    processor = module.get<ProjectNetOfficeConnectorProcessor>(ProjectNetOfficeConnectorProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should update a project', async () => {
    mockProjectJob.executeJob.mockResolvedValue({});

    await processor.process({} as Job);

    expect(mockProjectJob.executeJob).toHaveBeenCalled();
    expect(mockProjectJob.executeJob).toHaveBeenCalledWith();
  });
});
