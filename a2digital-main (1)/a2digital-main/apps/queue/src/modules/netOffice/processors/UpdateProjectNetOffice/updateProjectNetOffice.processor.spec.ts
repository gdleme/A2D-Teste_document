import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { ProjectNetOfficeService } from '../../services';
import { UpdateProjectNetOfficeProcessor } from './updateProjectNetOffice.processor';

describe('UpdateProjectNetOfficeProcessor', () => {
  let processor: UpdateProjectNetOfficeProcessor;
  const mockProjectService = {
    updateProject: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateProjectNetOfficeProcessor,
        {
          provide: ProjectNetOfficeService,
          useValue: mockProjectService
        }
      ]
    }).compile();

    processor = module.get<UpdateProjectNetOfficeProcessor>(UpdateProjectNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should update a project', async () => {
    const currentDate = new Date();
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
        },
        project: {
          id: Math.floor(Math.random() * 20),
          idNav: randomUUID(),
          title: 'existing_title',
          status: EProjectStatus.OPENING,
          pending: true,
          companyId: Math.floor(Math.random() * 20),
          estimatedAt: currentDate,
          externalId: '1',
          createdAt: currentDate,
          updatedAt: currentDate
        }
      }
    } as Job;

    const mockResult: Project = {
      id: mockJobData.data.project.id,
      idNav: mockJobData.data.project.idNav,
      title: mockJobData.data.item.titulo,
      status: mockJobData.data.project.status,
      pending: Number(mockJobData.data.item.aberto) === 1,
      companyId: mockJobData.data.project.companyId,
      estimatedAt: mockJobData.data.project.estimatedAt,
      externalId: mockJobData.data.item.id,
      comercialTicketNumber: null,
      createdAt: mockJobData.data.project.createdAt,
      updatedAt: new Date()
    };

    mockProjectService.updateProject.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockProjectService.updateProject).toHaveBeenCalledWith(
      mockJobData.data.item,
      mockJobData.data.project
    );
    expect(result).toBe(mockResult);
  });
});
