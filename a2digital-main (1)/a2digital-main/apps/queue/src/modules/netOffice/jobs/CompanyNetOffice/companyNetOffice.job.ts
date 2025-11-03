import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { CompanyNetOfficeService } from '../../services';

@Injectable()
export class CompanyNetOfficeJob {
  constructor(
    @Inject(CompanyNetOfficeService)
    private readonly companyService: CompanyNetOfficeService,
    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,
    @InjectQueue('CreateCompanyNetOffice') private readonly createCompanyNetOfficeQueue: Queue,
    @InjectQueue('UpdateCompanyNetOffice') private readonly updateCompanyNetOfficeQueue: Queue
  ) {}

  public async executeJob() {
    // const limit = process.env.MAX_LIMIT_COMPANIES;
    // const companies = await this.companyService.getCompanies({ limit });
    // try {
    //   for (const item of companies) {
    //     const company = await this.companiesRepository.findByExternalId(item.id);
    //     if (!company) {
    //       await this.createCompanyNetOfficeQueue.add('CreateCompanyNetOffice', { item });
    //     } else if (company.name !== item.nome || company.document !== item.documento) {
    //       await this.updateCompanyNetOfficeQueue.add('UpdateCompanyNetOffice', { item, company: company });
    //     }
    //   }
    // } catch (e) {
    //   console.error('Erro ao executar o job CompanyNetOffice', e);
    // }
  }
}
