import type { ClientProxy } from '@nestjs/microservices';
import type { Company, CompanyPriceTable, PriceTable } from 'database';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { ICompanyPriceTableRepository } from 'src/modules/priceTable/storage/repositories';
import { FakeCompanyPriceTableRepository } from 'src/modules/priceTable/storage/repositories/CompanyPriceTable/fakes/FakeCompanyPriceTable.repository';
import type { IPriceTableRepository } from 'src/modules/priceTable/storage/repositories/PriceTableRepository/IPriceTable.repository';
import { FakePriceTableRepository } from 'src/modules/priceTable/storage/repositories/PriceTableRepository/fakes/FakePriceTable.repository';
import { CompanyPriceTableService } from '../implementations/CompanyPriceTableService';
import type { ICompanyPriceTableService } from '../interfaces/ICompanyPriceTableService';

describe('CompanyPriceTableService', () => {
  let companyData: Company;
  let priceTableData: PriceTable;
  let companyPriceTableData: CompanyPriceTable;
  let companyPriceTableExpiringData: CompanyPriceTable;

  let companiesRepository: ICompaniesRepository;
  let priceTableRepository: IPriceTableRepository;
  let companyPriceTableRepository: ICompanyPriceTableRepository;
  let clientMock: ClientProxy;

  let companyPriceTableService: ICompanyPriceTableService;

  beforeEach(async () => {
    companiesRepository = new FakeCompaniesRepository();
    priceTableRepository = new FakePriceTableRepository();
    companyPriceTableRepository = new FakeCompanyPriceTableRepository(companiesRepository);

    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    companyPriceTableService = new CompanyPriceTableService(
      companyPriceTableRepository,
      clientMock
    );

    const companyToCreate: ICreateCompanyDTO = {
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    };

    companyData = await companiesRepository.create(companyToCreate);

    priceTableData = await priceTableRepository.create({
      title: companyData.name
    });

    const currentDate = new Date();
    const futureOneMouthDate = currentDate.setDate(currentDate.getDate() + 30);
    const futureTwoMouthDate = currentDate.setDate(currentDate.getDate() + 30);

    companyPriceTableExpiringData = await companyPriceTableRepository.create({
      companyId: companyData.id,
      priceTableId: priceTableData.id,
      expiredAt: new Date(futureOneMouthDate)
    });

    companyPriceTableData = await companyPriceTableRepository.create({
      companyId: companyData.id,
      priceTableId: priceTableData.id,
      expiredAt: new Date(futureTwoMouthDate)
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('expiredCompanyPriceTable', () => {
    it('should generate notifications for price tables expiring in 30 days', async () => {
      await companyPriceTableService.expiredCompanyPriceTable();

      expect(clientMock.emit).toHaveBeenCalledTimes(1);
      expect(clientMock.emit).toHaveBeenCalledWith('companyPriceTableExpired', {
        companyName: companyData.name,
        companyExternalId: companyData.externalId,
        expiredAt: companyPriceTableExpiringData.expiredAt
      });
      expect(clientMock.emit).not.toHaveBeenCalledWith('companyPriceTableExpired', {
        companyName: companyData.name,
        companyExternalId: companyData.externalId,
        expiredAt: companyPriceTableData.expiredAt
      });
    });
  });
});
