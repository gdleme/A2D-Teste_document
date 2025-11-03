import type { Document, TaskDocument } from 'database';
import type { CreateRequirementDTO } from '../dtos/CreateRequirement.dto';

export interface IRequirementsRepository {
  create(data: CreateRequirementDTO): Promise<TaskDocument>;
  createDocument(url: string): Promise<Document>;
}
