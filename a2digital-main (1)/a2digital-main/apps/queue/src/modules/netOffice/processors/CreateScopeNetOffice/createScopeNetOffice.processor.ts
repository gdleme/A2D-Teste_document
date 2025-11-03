import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ScopeNetOfficeService } from '../../services';

@Processor('CreateScopeNetOffice')
export class CreateScopeNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(ScopeNetOfficeService)
    private readonly scopeService: ScopeNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { item, projectId } = job.data;

    const result = await this.scopeService.createScope(item, projectId);

    return result;
  }
}
