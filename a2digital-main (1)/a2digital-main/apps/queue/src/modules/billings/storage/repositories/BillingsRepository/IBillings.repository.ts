import type { Billing } from 'database';
import type { ICreateBillingDTO } from '../../dtos/ICreateBilling.dto';
import type { IUpdateBillingDTO } from '../../dtos/IUpdateBilling.dto';

export const IBillingsRepositoryToken = Symbol('IBillingsRepository');

export interface IBillingsRepository {
  create(params: ICreateBillingDTO): Promise<Billing>;
  update(params: IUpdateBillingDTO): Promise<Billing>;
  findByProjectIdAndTaskId(projectId: number, taskId: number): Promise<Billing | null>;
}
