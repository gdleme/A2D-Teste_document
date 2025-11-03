import { Inject, Injectable } from '@nestjs/common';
import type { Job } from 'bullmq';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';

import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import type { ICompanyNetOfficeService } from './companyNetOffice.interface';

@Injectable()
export class CompanyNetOfficeService implements ICompanyNetOfficeService {
  constructor(
    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository
  ) {}

  public async createCompany(params: ICompanyNetOfficeService.Params, job: Job) {
    job.log('[INFO] 📦 Iniciando criação de empresa...');

    const fetchCompany = await this.netOfficeService.getCompanyById(params.id.toString());

    const document = this.netOfficeService.standardizeCNPJ(params.taxid);

    job.log(
      `[INFO] 🏗️ Criando empresa com externalId = ${params.id}, nome = "${params.companyName}"`
    );

    const company = await this.companiesRepository.create({
      name: params.companyName,
      externalId: params.id.toString(),
      document,
      createdAt: new Date(fetchCompany.data_cadastro),
      updatedAt: new Date(fetchCompany.data_cadastro),
      netofficeIntegration: false
    });

    job.log(
      `[SUCCESS] ✅ Empresa criada com sucesso (id = ${company.idNav}, nome = ${company.name})`
    );

    return company;
  }

  async updateCompany(params: ICompanyNetOfficeService.Params, job: Job) {
    const data: Record<string, any> = {};
    job.log('[INFO] 📦 Iniciando atualização da empresa...');

    job.log(`[INFO] 🔍 Buscando empresa com externalId = ${params.id}...`);

    const fetchCompany = await this.netOfficeService.getCompanyById(params.id.toString());

    const company = await this.companiesRepository.findByExternalId(fetchCompany.id);

    if (!company) {
      job.log(`[ERROR] ❌ Empresa com externalId = ${params.id} não encontrada`);

      return this.createCompany(params, job);
    }

    job.log(`[SUCCESS] ✅ Empresa encontrada: idNav = ${company.idNav}, nome = ${company.name}`);

    if (params.companyName !== company.name) {
      job.log(
        `[INFO] ✏️ Nome divergente: atualizando de "${company.name}" para "${params.companyName}"`
      );
      data.name = params.companyName;
    }

    const document = this.netOfficeService.standardizeCNPJ(params.taxid);
    if (document !== company.document) {
      job.log(
        `[INFO] 📝 Documento divergente: atualizando de "${company.document}" para "${document}"`
      );
      data.document = document;
    }

    if (Object.keys(data).length === 0) {
      job.log('[WARN] ⚠️ Nenhuma alteração necessária para esta empresa');
      return company;
    }

    const updatedCompany = await this.companiesRepository.update(company.idNav, data);
    job.log(`[SUCCESS] ✅ Empresa atualizada com sucesso (id = ${updatedCompany.idNav})`);

    return updatedCompany;
  }

  public async findByExternalIdOrCreateIfNotExists(externalId: string) {
    const company = await this.companiesRepository.findByExternalId(externalId);

    if (!company) {
      const fetchCompany = await this.netOfficeService.getCompanyById(externalId);

      const created = await this.companiesRepository.create({
        externalId,
        name: fetchCompany.nome,
        netofficeIntegration: false,
        document: fetchCompany.documento,
        createdAt: new Date(fetchCompany.data_cadastro),
        updatedAt: new Date(fetchCompany.data_cadastro)
      });

      return created;
    }

    return company;
  }
}
