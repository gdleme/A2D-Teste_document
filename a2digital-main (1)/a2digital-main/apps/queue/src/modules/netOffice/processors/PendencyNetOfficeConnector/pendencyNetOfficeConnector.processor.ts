import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { PendencyNetOfficeJob } from '../../jobs';

@Processor('PendencyNetOfficeConnector')
export class PendencyNetOfficeConnectorProcessor extends WorkerHost {
  constructor(
    @Inject(PendencyNetOfficeJob)
    private readonly pendencyJob: PendencyNetOfficeJob
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    await this.pendencyJob.executeJob();
  }
}
