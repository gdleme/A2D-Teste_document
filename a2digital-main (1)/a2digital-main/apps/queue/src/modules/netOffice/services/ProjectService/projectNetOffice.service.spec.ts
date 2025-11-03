import type { INetOfficeService } from '@a2digital/netoffice';
import type { Job } from 'bullmq';

import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { ProjectRepository } from 'src/modules/projects/repositories/implementations/ProjectRepository';
import type { CompanyNetOfficeService } from '../CompanyService/companyNetOffice.service';
import { ProjectNetOfficeService } from './projectNetOffice.service';

describe('ProjectNetOfficeService', () => {
  let service: ProjectNetOfficeService;
  let projectRepository: IProjectRepository;
  let companyNetOfficeService: CompanyNetOfficeService;
  let job: Job;

  beforeEach(() => {
    projectRepository = new ProjectRepository(null);

    companyNetOfficeService = {
      findByExternalIdOrCreateIfNotExists: jest.fn()
    } as unknown as CompanyNetOfficeService;

    job = {
      data: {},
      log: jest.fn()
    } as unknown as Job;

    service = new ProjectNetOfficeService(projectRepository, companyNetOfficeService);
  });

  describe('CreateProject', () => {
    it('should create a project successfully', async () => {
      job.data = {
        id: 1,
        name: 'Project A',
        code: 'C123',
        customer: { id: 10, companyName: 'TestCo', taxid: '123' }
      };

      const company = { id: 99, idNav: 'COMP1', externalId: '10', name: 'TestCo' };
      const project = { idNav: 'PRJ1', title: 'Project A' };

      companyNetOfficeService.findByExternalIdOrCreateIfNotExists = jest
        .fn()
        .mockResolvedValue(company);
      projectRepository.create = jest.fn().mockResolvedValue(project);

      const result = await service.createProject(job);

      expect(companyNetOfficeService.findByExternalIdOrCreateIfNotExists).toHaveBeenCalledWith(
        '10'
      );
      expect(projectRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Project A',
          companyId: Number(company.id),
          status: EProjectStatus.OPENING
        })
      );
      expect(job.log).toHaveBeenCalledWith(
        `[SUCCESS] ✅ Projeto criado com sucesso (id = ${project.idNav}, nome = ${project.title})`
      );
      expect(result).toEqual(project);
    });
  });

  describe('UpdateProject', () => {
    it('should create project if not found', async () => {
      job.data = { id: 1, name: 'New Project', code: 'X1', customer: { id: 10 } };

      projectRepository.findByExternalId = jest.fn().mockResolvedValue(null);

      const spy = jest.spyOn(service, 'createProject').mockResolvedValue({ idNav: 'PRJ1' } as any);

      const result = await service.updateProject(job);

      expect(spy).toHaveBeenCalledWith(job);
      expect(result).toEqual({ idNav: 'PRJ1' });
    });

    it('should update project when fields differ', async () => {
      job.data = { id: 1, name: 'New Title', code: 'NEW123', customer: { id: 20 } };

      const existingProject = {
        idNav: 'PRJ1',
        title: 'Old Title',
        comercialTicketNumber: 'OLD123',
        company: { externalId: '10' }
      };
      const updatedProject = {
        ...existingProject,
        title: 'New Title',
        comercialTicketNumber: 'NEW123'
      };
      const company = { id: 77, externalId: '20' };

      projectRepository.findByExternalId = jest.fn().mockResolvedValue(existingProject);
      companyNetOfficeService.findByExternalIdOrCreateIfNotExists = jest
        .fn()
        .mockResolvedValue(company);
      projectRepository.update = jest.fn().mockResolvedValue(updatedProject);

      const result = await service.updateProject(job);

      expect(projectRepository.update).toHaveBeenCalledWith('PRJ1', {
        title: 'New Title',
        companyId: 77,
        comercialTicketNumber: 'NEW123'
      });
      expect(result).toEqual(updatedProject);
    });

    it('should return project if no updates are needed', async () => {
      job.data = { id: 1, name: 'Same Title', code: 'CODE1', customer: { id: 10 } };

      const existingProject = {
        idNav: 'PRJ1',
        title: 'Same Title',
        comercialTicketNumber: 'CODE1',
        company: { externalId: '10' }
      };

      projectRepository.findByExternalId = jest.fn().mockResolvedValue(existingProject);
      projectRepository.update = jest.fn();

      const result = await service.updateProject(job);

      expect(projectRepository.update).not.toHaveBeenCalled();
      expect(result).toBe(existingProject);
    });
  });
});
