import {
  BadRequestException,
  HttpStatus,
  Inject,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import type { TaskDocument } from 'database';
import type { Requirement } from 'src/modules/requirements/entities/Requirement';
import type { IRequirementsRepository } from 'src/modules/requirements/repositories/requirement.repository.interface';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IApiProvider } from 'src/shared/providers/APIs/models/IApiProvider';
import type { IRequirement } from '../../dtos/IRequirement';

export class RequirementNetOfficeService {
  constructor(
    @Inject('IApiProvider')
    private apiProvider: IApiProvider,
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository,
    @Inject('IRequirementsRepository')
    private requirementsRepository: IRequirementsRepository
  ) {}

  async getRequirements(ticketId: string): Promise<IRequirement> {
    const response = await this.apiProvider.get<IRequirement | null>(`/BuilderGetData?id=1&secao_pai_id=${ticketId}&secao_pai=os&sql=true`);

    if (!response.body.data) {
      return { data: [] };
    }

    if (response.statusCode === HttpStatus.UNAUTHORIZED) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.statusCode === HttpStatus.BAD_REQUEST) {
      throw new BadRequestException('Bad Request');
    }

    return response.body;
  }

  async createRequirement(item: Requirement, taskId: string): Promise<TaskDocument> {
    const task = await this.taskRepository.findByExternalId(taskId);

    if (!task) {
      throw new NotFoundException(`Task with external id = ${taskId} not found`);
    }

    const taskDocument = await this.requirementsRepository.create({
      taskId: task.id,
      title: item.ca_10
    });

    return taskDocument;
  }
}
