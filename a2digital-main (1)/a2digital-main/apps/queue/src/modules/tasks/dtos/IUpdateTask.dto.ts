import type { ICreateTaskDTO } from './ICreateTask.dto';

export type IUpdateTaskDTO = Partial<ICreateTaskDTO> & { billingId?: number };
