import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { ProjectNetOfficeService } from '../../services';
import { CreateProjectNetOfficeProcessor } from './createProjectNetOffice.processor';

describe('CreateProjectNetOfficeProcessor', () => {
  let processor: CreateProjectNetOfficeProcessor;
  const mockProjectService = {
    createProject: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateProjectNetOfficeProcessor,
        {
          provide: ProjectNetOfficeService,
          useValue: mockProjectService
        }
      ]
    }).compile();

    processor = module.get<CreateProjectNetOfficeProcessor>(CreateProjectNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a project', async () => {
    const mockJobData = {
      data: {
        item: {
          id: '1',
          titulo: 'any_title',
          status: 'any_status',
          categoria: 'any_category',
          operador: 'any_email@email.com',
          aberto: '1',
          data_criacao: '2023-10-26 13:55:59',
          cliente_id: 'existing_company_external_id',
          cliente_nome: 'any_client'
        }
      }
    } as Job;

    const currentDate = new Date();

    const mockResult: Project = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      title: mockJobData.data.item.titulo,
      status: EProjectStatus.OPENING,
      pending: Number(mockJobData.data.item.aberto) === 1,
      companyId: Math.floor(Math.random() * 20),
      estimatedAt: new Date(),
      externalId: mockJobData.data.item.id,
      comercialTicketNumber: null,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    mockProjectService.createProject.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockProjectService.createProject).toHaveBeenCalledWith(mockJobData.data.item);
    expect(result).toBe(mockResult);
  });
});
