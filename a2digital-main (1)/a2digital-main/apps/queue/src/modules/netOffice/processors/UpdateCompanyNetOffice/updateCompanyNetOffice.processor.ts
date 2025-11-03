import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { CompanyNetOfficeService } from '../../services';

@Processor('UpdateCompanyNetOffice')
export class UpdateCompanyNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(CompanyNetOfficeService)
    private readonly companyService: CompanyNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    return this.companyService.updateCompany(job.data, job);
  }
}
