import type { TaskPendency } from 'database';
import type { CreatePendencyDTO } from '../dtos/CreatePendency.dto';
import type { UpdatePendencyDTO } from '../dtos/UpdatePendency.dto';

export interface IPendenciesRepository {
  create(data: CreatePendencyDTO): Promise<TaskPendency>;
  findLastByTaskId(id: number): Promise<TaskPendency | null>;
  findByExternalId(externalId: string): Promise<TaskPendency | null>;
  update(data: UpdatePendencyDTO): Promise<TaskPendency>;
}
