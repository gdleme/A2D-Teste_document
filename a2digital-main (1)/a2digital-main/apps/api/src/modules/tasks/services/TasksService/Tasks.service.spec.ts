import type { ITaskRepository } from '../../repositories/TasksRepository/ITaskRepository';
import { TaskRepository } from '../../repositories/TasksRepository/implementations/TaskRepository';
import type { ITasksService } from './ITasks.service';
import { TasksService } from './Tasks.service';

describe('TasksService', () => {
  let service: ITasksService;
  let taskRepository: ITaskRepository;

  beforeEach(() => {
    taskRepository = new TaskRepository(undefined);

    service = new TasksService(taskRepository);
  });

  describe('FindAll', () => {
    it('should call repository with correct params', async () => {
      const params: ITasksService.FindAllParams = { page: 1, limit: 5 } as any;
      const fakeTasks = [{ id: 'task-1' }, { id: 'task-2' }] as any;

      taskRepository.findAllByFilters = jest.fn().mockResolvedValue(fakeTasks);

      const result = await service.findAll(params);

      expect(taskRepository.findAllByFilters).toHaveBeenCalledWith(params);
      expect(result).toEqual(fakeTasks);
    });

    it('should return empty array when repository returns empty', async () => {
      const params: ITasksService.FindAllParams = { page: 1, limit: 5 } as any;

      taskRepository.findAllByFilters = jest.fn().mockResolvedValue([]);

      const result = await service.findAll(params);

      expect(result).toEqual([]);
    });

    it('should throw an error when repository throws', async () => {
      const params: ITasksService.FindAllParams = { page: 1, limit: 5 } as any;

      taskRepository.findAllByFilters = jest.fn().mockRejectedValue(new Error('DB error'));

      await expect(service.findAll(params)).rejects.toThrow('DB error');
    });
  });
});
