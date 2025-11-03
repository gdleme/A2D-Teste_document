import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ScopeNetOfficeJob } from '../../jobs';

@Processor('ScopeNetOfficeConnector')
export class ScopeNetOfficeConnectorProcessor extends WorkerHost {
  constructor(
    @Inject(ScopeNetOfficeJob)
    private readonly scopeJob: ScopeNetOfficeJob
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    await this.scopeJob.executeJob();
  }
}
