import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { ScopeNetOfficeService } from '../../services';

@Processor('UpdateScopeNetOffice')
export class UpdateScopeNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(ScopeNetOfficeService)
    private readonly scopeService: ScopeNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { item, scopeId } = job.data;

    const result = await this.scopeService.updateScope(scopeId, item);

    return result;
  }
}
