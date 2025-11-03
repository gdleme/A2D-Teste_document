import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import type { TaskPendency } from 'database';
import { PendencyNetOfficeService } from '../../services/PendencyService/pendencyNetOffice.service';

@Processor('CreatePendencyNetOffice')
export class CreatePendencyNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(PendencyNetOfficeService)
    private readonly pendencyService: PendencyNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<TaskPendency> {
    const item = job.data;

    const result = await this.pendencyService.createPendency(item, job);

    return result;
  }
}
