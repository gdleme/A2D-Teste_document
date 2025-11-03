import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ProjectNetOfficeService } from '../../services';

@Processor('UpdateProjectNetOffice')
export class UpdateProjectNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(ProjectNetOfficeService)
    private readonly projectService: ProjectNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<object> {
    return await this.projectService.updateProject(job.data, job);
  }
}
