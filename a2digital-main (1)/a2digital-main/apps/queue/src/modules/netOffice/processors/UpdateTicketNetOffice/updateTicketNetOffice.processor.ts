import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { TicketNetOfficeService } from '../../services';

@Processor('UpdateTicketNetOffice')
export class UpdateTicketNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(TicketNetOfficeService)
    private readonly ticketService: TicketNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    return this.ticketService.updateTicket(job.data, job);
  }
}
