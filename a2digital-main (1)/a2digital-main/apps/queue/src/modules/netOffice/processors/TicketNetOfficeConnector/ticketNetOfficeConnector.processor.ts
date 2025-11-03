import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { TicketNetOfficeJob } from '../../jobs';

@Processor('TicketNetOfficeConnector')
export class TicketNetOfficeConnectorProcessor extends WorkerHost {
  constructor(
    @Inject(TicketNetOfficeJob)
    private readonly ticketJob: TicketNetOfficeJob
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    await this.ticketJob.executeJob();
  }
}
