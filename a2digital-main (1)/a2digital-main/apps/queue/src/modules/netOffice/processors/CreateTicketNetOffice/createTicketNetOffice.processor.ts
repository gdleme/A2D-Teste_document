import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { TicketNetOfficeService } from '../../services';

@Processor('CreateTicketNetOffice')
export class CreateTicketNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(TicketNetOfficeService)
    private readonly ticketService: TicketNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { task, scopeId } = job.data;

    const result = await this.ticketService.createTicket(task, scopeId, job);

    return result;
  }
}
