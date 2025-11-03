import type { Job } from 'bullmq';
import type { Task } from 'src/modules/tasks/entities/Task';

export interface ITicketNetOfficeService {
  createTicket(
    params: ITicketNetOfficeService.Params,
    scopeId: number,
    job: Job
  ): Promise<ITicketNetOfficeService.Result>;
  updateTicket(
    params: ITicketNetOfficeService.Params,
    job: Job
  ): Promise<ITicketNetOfficeService.Result>;
}

export namespace ITicketNetOfficeService {
  export type Params = Partial<{
    id: number;
    title: string;
    category: string;
    operationalStatus: string;
    taskStatus: string;
    squad: string;
    squadLeader: string;
    desiredDate: string;
    code: number;
    descrition: string;
    state: string;
    city: string;
    financialStatus: string;
    isBillingAllowed: string;
    value: string;
    billed: string;
    pendingBilling: string;
    increase: string;
    discount: string;
    balance: string;
    fees: string;
  }>;

  export type Result = Task;
}
