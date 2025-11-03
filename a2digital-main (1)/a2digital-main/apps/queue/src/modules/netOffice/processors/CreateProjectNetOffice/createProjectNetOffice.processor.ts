import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ProjectNetOfficeService } from '../../services';

@Processor('CreateProjectNetOffice')
export class CreateProjectNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(ProjectNetOfficeService)
    private readonly projectService: ProjectNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    return this.projectService.createProject(job.data, job);
  }
}
