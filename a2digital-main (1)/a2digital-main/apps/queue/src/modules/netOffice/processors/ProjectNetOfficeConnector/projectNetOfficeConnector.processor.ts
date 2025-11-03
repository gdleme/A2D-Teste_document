import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ProjectNetOfficeJob } from '../../jobs';

@Processor('ProjectNetOfficeConnector')
export class ProjectNetOfficeConnectorProcessor extends WorkerHost {
  constructor(
    @Inject(ProjectNetOfficeJob)
    private readonly projectJob: ProjectNetOfficeJob
  ) {
    super();
  }

  async process(job: Job) {
    await this.projectJob.executeJob(job);
  }
}
