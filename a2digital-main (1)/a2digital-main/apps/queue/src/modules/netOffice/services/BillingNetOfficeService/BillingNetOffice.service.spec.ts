import type { INetOfficeService, NetOfficeService } from '@a2digital/netoffice';
import {
  BillingsRepository,
  type IBillingsRepository
} from 'src/modules/billings/storage/repositories/BillingsRepository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { ProjectRepository } from 'src/modules/projects/repositories/implementations/ProjectRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { TaskRepository } from 'src/modules/tasks/repositories/TasksRepository/implementations/TaskRepository';
import { BillingNetOfficeService } from './BillingNetOffice.service';
import type { IBillingNetOfficeService } from './IBillingNetOffice.service';

describe('BillingNetOfficeService', () => {
  let service: IBillingNetOfficeService;
  let taskRepository: ITaskRepository;
  let projectRepository: IProjectRepository;
  let billingRepository: IBillingsRepository;
  let netOfficeService: INetOfficeService;
  let job: any;

  beforeEach(() => {
    taskRepository = new TaskRepository(undefined);
    projectRepository = new ProjectRepository(undefined);
    billingRepository = new BillingsRepository(undefined);
    netOfficeService = { getTicketById: jest.fn() } as unknown as INetOfficeService;
    job = { log: jest.fn() };

    service = new BillingNetOfficeService(
      taskRepository,
      projectRepository,
      billingRepository,
      netOfficeService
    );
  });

  describe('create', () => {
    const params: any = {
      servicesBilling: [
        {
          serviceId: 123,
          serviceDetails: { pendingBilling: 1000 }
        }
      ]
    };

    const mockTask = { id: 'task-1' };
    const mockProject = { id: 'project-1' };
    const mockTicket = { id: 'ticket-1', workspace_projeto_equipe: 'proj-1' };
    const mockBilling = { id: 'billing-1' };

    beforeEach(() => {
      taskRepository.findByExternalId = jest.fn().mockResolvedValue(mockTask);
      netOfficeService.getTicketById = jest.fn().mockResolvedValue(mockTicket);
      projectRepository.findByExternalId = jest.fn().mockResolvedValue(mockProject);
      billingRepository.create = jest.fn().mockResolvedValue(mockBilling);
    });

    it('should create a billing successfully', async () => {
      const result = await service.create(params, job);

      expect(taskRepository.findByExternalId).toHaveBeenCalledWith('123');
      expect(netOfficeService.getTicketById).toHaveBeenCalledWith('123');
      expect(projectRepository.findByExternalId).toHaveBeenCalledWith('proj-1');
      expect(billingRepository.create).toHaveBeenCalledWith({
        taskId: 'task-1',
        projectId: 'project-1',
        pendingBilling: 1000
      });

      expect(result).toEqual([mockBilling]);
      expect(job.log).toHaveBeenCalledWith(expect.stringContaining('🎉 Finalizado'));
    });

    it('should throw if task not found', async () => {
      taskRepository.findByExternalId = jest.fn().mockResolvedValue(null);

      await expect(service.create(params, job)).rejects.toThrow(
        'Task with external id = 123 not found'
      );
    });

    it('should throw if netOffice ticket not found', async () => {
      netOfficeService.getTicketById = jest.fn().mockResolvedValue(null);

      await expect(service.create(params, job)).rejects.toThrow(
        'NetOffice Ticket com id=123 não encontrado'
      );
    });

    it('should throw if project not found', async () => {
      projectRepository.findByExternalId = jest.fn().mockResolvedValue(null);

      await expect(service.create(params, job)).rejects.toThrow(
        'Project with externalId = proj-1 not found'
      );
    });
  });
});
