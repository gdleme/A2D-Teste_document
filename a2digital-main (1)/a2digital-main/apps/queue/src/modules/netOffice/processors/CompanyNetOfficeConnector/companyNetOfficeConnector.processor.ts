import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { CompanyNetOfficeJob } from '../../jobs';

@Processor('CompanyNetOfficeConnector')
export class CompanyNetOfficeConnectorProcessor extends WorkerHost {
  constructor(
    @Inject(CompanyNetOfficeJob)
    private readonly companyJob: CompanyNetOfficeJob
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    await this.companyJob.executeJob();
  }
}
