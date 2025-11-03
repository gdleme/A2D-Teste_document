import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { CompanyNetOfficeService } from '../../services/CompanyService/companyNetOffice.service';

@Processor('CreateCompanyNetOffice')
export class CreateCompanyNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(CompanyNetOfficeService)
    private readonly companyService: CompanyNetOfficeService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    return this.companyService.createCompany(job.data, job);
  }
}
