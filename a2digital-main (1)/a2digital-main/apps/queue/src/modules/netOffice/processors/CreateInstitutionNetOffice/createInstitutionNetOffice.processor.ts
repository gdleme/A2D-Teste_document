import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { InstitutionNetOfficeService } from '../../services';

@Processor('CreateInstitutionNetOffice')
export class CreateInstitutionNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(InstitutionNetOfficeService)
    private readonly institutionService: InstitutionNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { title } = job.data;

    const result = await this.institutionService.createInstitution(title);

    return result;
  }
}
