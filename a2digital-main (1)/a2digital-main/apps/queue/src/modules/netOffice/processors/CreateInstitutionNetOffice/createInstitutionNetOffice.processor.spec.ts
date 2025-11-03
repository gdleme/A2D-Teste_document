import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { Institution } from 'src/modules/institutions/entities/Institution.entity';
import { InstitutionNetOfficeService } from '../../services';
import { CreateInstitutionNetOfficeProcessor } from './createInstitutionNetOffice.processor';

describe('CreateInstitutionNetOfficeProcessor', () => {
  let processor: CreateInstitutionNetOfficeProcessor;
  const mockInstitutionService = {
    createInstitution: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateInstitutionNetOfficeProcessor,
        {
          provide: InstitutionNetOfficeService,
          useValue: mockInstitutionService
        }
      ]
    }).compile();

    processor = module.get<CreateInstitutionNetOfficeProcessor>(
      CreateInstitutionNetOfficeProcessor
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a institution', async () => {
    const mockJobData = {
      data: {
        title: 'any_institution_title'
      }
    } as Job;

    const currentDate = new Date();

    const mockResult: Institution = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      title: mockJobData.data.title,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    mockInstitutionService.createInstitution.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockInstitutionService.createInstitution).toHaveBeenCalledWith(mockJobData.data.title);
    expect(result).toBe(mockResult);
  });
});
