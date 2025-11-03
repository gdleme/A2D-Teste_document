import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { LeadsService } from '../services/LeadsService/implementations/LeadsService';

@Processor('ProcessLead')
export class ProcessLeadProcessor extends WorkerHost {
  constructor(
    @Inject(LeadsService)
    private readonly leadsService: LeadsService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    this.leadsService.processPendingLead(_job.data);
  }
}
