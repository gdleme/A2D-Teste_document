import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { CompanyNetOfficeJob } from '../../jobs';
import { CompanyNetOfficeConnectorProcessor } from './companyNetOfficeConnector.processor';

describe('CompanyNetOfficeConnectorProcessor', () => {
  let processor: CompanyNetOfficeConnectorProcessor;
  const mockCompanyJob = {
    executeJob: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompanyNetOfficeConnectorProcessor,
        {
          provide: CompanyNetOfficeJob,
          useValue: mockCompanyJob
        }
      ]
    }).compile();

    processor = module.get<CompanyNetOfficeConnectorProcessor>(CompanyNetOfficeConnectorProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should update a company', async () => {
    mockCompanyJob.executeJob.mockResolvedValue({});

    await processor.process({} as Job);

    expect(mockCompanyJob.executeJob).toHaveBeenCalled();
    expect(mockCompanyJob.executeJob).toHaveBeenCalledWith();
  });
});
