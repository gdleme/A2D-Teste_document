import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { CompanyPriceTableService } from '../service/CompanyPriceTableService/implementations/CompanyPriceTableService';

@Processor('ExpiredPriceTable')
export class ExpiredPriceTableProcessor extends WorkerHost {
  constructor(
    @Inject(CompanyPriceTableService)
    private readonly companyPriceTableService: CompanyPriceTableService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    this.companyPriceTableService.expiredCompanyPriceTable();
  }
}
