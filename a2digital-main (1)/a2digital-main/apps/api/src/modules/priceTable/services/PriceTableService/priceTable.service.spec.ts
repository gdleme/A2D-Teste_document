/* eslint-disable camelcase */
import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import type { State } from 'src/modules/addresses/entities/State.entity';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeCountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/fakes/FakeCountries.repository';
import { FakeStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/fakes/FakeStates.repository';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos/ICreateCompany.dto';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { Service } from 'src/modules/kits/entities/Kit';
import type { ServiceItem } from 'src/modules/kits/entities/ServiceItem';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
import { FakeServiceRepository } from 'src/modules/kits/repositories/KitRepository/fake/FakeService.repository';
import { FakeServiceItemCostPriceRepository } from 'src/modules/kits/repositories/ServiceItemCostPriceRepository/fakes/FakeServiceItemCostPrice.repository';
import { FakeServiceItemCostRepository } from 'src/modules/kits/repositories/ServiceItemCostRepository/fakes/FakeServiceItemCost.repository';
import { FakeServiceItemPriceRepository } from 'src/modules/kits/repositories/ServiceItemPriceRepository/fakes/FakeServiceItemPrice.repository';
import { FakeServiceItemRepository } from 'src/modules/kits/repositories/ServiceItemRepository/fake/FakeServiceItem.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { IListPriceTableFiltersRepositoryDTO, IUpdatePriceTableAndItemsDTO } from '../../dtos';
import type { CompanyPriceTable } from '../../entities/CompanyPriceTable.entity';
import type { PriceTable } from '../../entities/PriceTable.entity';
import { FakeCompanyPriceTableRepository } from '../../repositories/CompanyPriceTableRepository/fakes/FakeCompanyPriceTable.repository';
import { FakePriceTableRepository } from '../../repositories/PriceTableRepository/fakes/FakePriceTable.repository';
import { PriceTableService } from './priceTable.service';

const companyData: ICreateCompanyDTO = {
  name: 'any_company',
  document: '20.589.182/0001-95',
  externalId: 'any_external_id'
};

describe('PriceTableService', () => {
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakePriceTableRepository: FakePriceTableRepository;
  let fakeCompanyPriceTableRepository: FakeCompanyPriceTableRepository;
  let fakeServiceRepository: FakeServiceRepository;
  let fakeServiceItemRepository: FakeServiceItemRepository;
  let fakeServiceItemPriceRepository: FakeServiceItemPriceRepository;
  let fakeServiceItemCostRepository: FakeServiceItemCostRepository;
  let fakeServiceItemCostPriceRepository: FakeServiceItemCostPriceRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCountriesRepository: FakeCountriesRepository;

  let xlsxService: XlsxService;
  let priceTableService: PriceTableService;

  let company: Company;
  let country: Country;
  let state: State;
  let city: City;
  let priceTableData: PriceTable;
  let priceTableForCompanyData: PriceTable;
  let companyPriceTable: CompanyPriceTable;
  let service: Service;
  let serviceItem: ServiceItem;
  let serviceItemPrice: ServiceItemPrice;

  beforeEach(async () => {
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeCompanyPriceTableRepository = new FakeCompanyPriceTableRepository();
    fakePriceTableRepository = new FakePriceTableRepository(
      fakeCompaniesRepository,
      fakeCompanyPriceTableRepository
    );
    fakeServiceItemPriceRepository = new FakeServiceItemPriceRepository();
    fakeServiceItemCostRepository = new FakeServiceItemCostRepository();
    fakeServiceItemCostPriceRepository = new FakeServiceItemCostPriceRepository();
    fakeServiceItemRepository = new FakeServiceItemRepository(
      fakeServiceItemPriceRepository,
      fakeServiceItemCostRepository,
      fakeServiceItemCostPriceRepository
    );
    fakeServiceRepository = new FakeServiceRepository(
      fakeServiceItemRepository,
      fakeServiceItemPriceRepository,
      fakeServiceItemCostRepository,
      fakeServiceItemCostPriceRepository
    );
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);
    xlsxService = new XlsxService();

    priceTableService = new PriceTableService(
      xlsxService,
      fakeCompaniesRepository,
      fakePriceTableRepository,
      fakeCompanyPriceTableRepository,
      fakeServiceRepository,
      fakeServiceItemRepository,
      fakeServiceItemPriceRepository,
      fakeServiceItemCostRepository,
      fakeServiceItemCostPriceRepository,
      fakeCitiesRepository,
      fakeStatesRepository,
      fakeCountriesRepository
    );

    company = await fakeCompaniesRepository.create(companyData);
    country = await fakeCountriesRepository.create({ name: 'any_country' });
    state = await fakeStatesRepository.create({ name: 'any_state', countryId: country.id });
    city = await fakeCitiesRepository.create({ name: 'any_city', stateId: state.id });
    priceTableData = await fakePriceTableRepository.create({
      title: 'any_price_table_title'
    });
    priceTableForCompanyData = await fakePriceTableRepository.create({
      title: company.name
    });
    companyPriceTable = await fakeCompanyPriceTableRepository.create({
      priceTableId: priceTableForCompanyData.id,
      companyId: company.id,
      expiredAt: new Date()
    });
    service = await fakeServiceRepository.createService({
      title: 'any_service',
      externalId: '123'
    });
    serviceItem = await fakeServiceItemRepository.createServiceItem({
      title: 'any_service_item',
      externalId: '456',
      serviceId: service.id
    });
    serviceItemPrice = await fakeServiceItemPriceRepository.create({
      serviceItemId: serviceItem.id,
      priceTableId: priceTableData.id,
      price: 100
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('listAllCase', () => {
    it('should be able to list all price table', async () => {
      const filters: IListPriceTableFiltersRepositoryDTO = {
        per: 10,
        page: 1
      };

      const data = await priceTableService.listAll(filters);

      expect(data).toStrictEqual(
        expect.objectContaining({
          totalCount: 2,
          data: expect.arrayContaining([
            expect.objectContaining({
              idNav: priceTableData.idNav,
              title: priceTableData.title
            }),
            expect.objectContaining({
              idNav: priceTableForCompanyData.idNav,
              title: priceTableForCompanyData.title
            })
          ])
        })
      );
    });

    it('should be able to list all price table considering filters', async () => {
      const filters: IListPriceTableFiltersRepositoryDTO = {
        per: 10,
        page: 1,
        createdAt: priceTableForCompanyData.createdAt,
        expiredAt: companyPriceTable.expiredAt,
        document: company.document
      };

      const data = await priceTableService.listAll(filters);

      expect(data).toStrictEqual(
        expect.objectContaining({
          totalCount: 1,
          data: expect.arrayContaining([
            expect.objectContaining({
              idNav: priceTableForCompanyData.idNav,
              title: priceTableForCompanyData.title,
              companyPriceTables: expect.arrayContaining([
                expect.objectContaining({
                  idNav: companyPriceTable.idNav,
                  expiredAt: companyPriceTable.expiredAt,
                  company: expect.objectContaining({
                    name: company.name,
                    document: company.document
                  })
                })
              ])
            })
          ])
        })
      );
    });
  });

  describe('findByIdCase', () => {
    it('should be able to list price table by the given id', async () => {
      const data = await priceTableService.findById(priceTableData.idNav);

      expect(data).toStrictEqual(
        expect.objectContaining({
          idNav: priceTableData.idNav,
          title: priceTableData.title
        })
      );
    });

    it('should generate an error if the price table is not found', async () => {
      expect.assertions(2);

      try {
        await priceTableService.findById('non-existing-price-table');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Price table with id = non-existing-price-table not found'
        );
      }
    });
  });

  describe('bulkCreationCase', () => {
    const fakeFile = {
      fieldname: 'fileField',
      originalname: 'example.csv',
      encoding: 'utf-8',
      mimetype: 'text/csv',
      buffer: Buffer.from('')
    } as Express.Multer.File;

    it('should be able to create a bulk price table', async () => {
      jest.spyOn(xlsxService, 'readFileWithMultipleTabs').mockResolvedValue([
        [
          {
            servico: 'Service 1',
            codigo_netoffice: '123',
            descricao: 'Description 1',
            valor: 100.0,
            cidade: 'any_city',
            estado: 'any_state'
          }
        ],
        [
          {
            codigo_netoffice: '123',
            custas: 1,
            descricao: 'Description 3',
            valor: 200.0,
            cidade: '',
            estado: ''
          }
        ]
      ]);

      const result = await priceTableService.bulkCreation(fakeFile, {});

      const serviceItems = await fakeServiceItemRepository.findByExternalId('123');

      expect(result.fees.importedQuantity).toBe(1);
      expect(result.fees.notImportedQuantity).toBe(0);
      expect(result.fees.failedImports).toEqual([]);
      expect(result.costs.importedQuantity).toBe(1);
      expect(result.costs.notImportedQuantity).toBe(0);
      expect(result.costs.failedImports).toEqual([]);
      expect(serviceItems.serviceItemPrices.length).not.toBe(0);
      expect(serviceItems).toStrictEqual(
        expect.objectContaining({
          externalId: '123',
          title: 'Description 1',
          serviceItemPrices: expect.arrayContaining([
            expect.objectContaining({
              price: 100,
              cityId: city.id,
              stateId: state.id
            })
          ]),
          serviceItemCosts: expect.arrayContaining([
            expect.objectContaining({
              title: 'Description 3',
              externalId: '1',
              serviceItemCostPrices: expect.arrayContaining([
                expect.objectContaining({
                  price: 200,
                  cityId: null,
                  stateId: null
                })
              ])
            })
          ])
        })
      );
    });

    it('should be able to create a bulk price table for a company', async () => {
      jest.spyOn(xlsxService, 'readFileWithMultipleTabs').mockResolvedValue([
        [
          {
            servico: 'Service 1',
            codigo_netoffice: '123',
            descricao: 'Description 1',
            valor: 100.0,
            cidade: '',
            estado: 'any_state'
          }
        ],
        [
          {
            codigo_netoffice: '123',
            custas: 1,
            descricao: 'Description 3',
            valor: 200.0,
            cidade: 'any_city',
            estado: 'any_state'
          }
        ]
      ]);

      const currentDate = new Date();
      const futureDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);

      const result = await priceTableService.bulkCreation(fakeFile, {
        companyId: company.idNav,
        expiredAt: futureDate.toDateString()
      });

      expect(result.fees.importedQuantity).toBe(1);
      expect(result.fees.notImportedQuantity).toBe(0);
      expect(result.fees.failedImports).toEqual([]);
      expect(result.costs.importedQuantity).toBe(1);
      expect(result.costs.notImportedQuantity).toBe(0);
      expect(result.costs.failedImports).toEqual([]);

      const serviceItems = await fakeServiceItemRepository.findByExternalId('123');

      expect(serviceItems.serviceItemPrices.length).not.toBe(0);
      expect(serviceItems).toStrictEqual(
        expect.objectContaining({
          externalId: '123',
          title: 'Description 1',
          serviceItemPrices: expect.arrayContaining([
            expect.objectContaining({
              price: 100,
              cityId: null,
              stateId: state.id
            })
          ]),
          serviceItemCosts: expect.arrayContaining([
            expect.objectContaining({
              title: 'Description 3',
              externalId: '1',
              serviceItemCostPrices: expect.arrayContaining([
                expect.objectContaining({
                  price: 200,
                  cityId: city.id,
                  stateId: state.id
                })
              ])
            })
          ])
        })
      );

      const companyPriceTable = await fakeCompanyPriceTableRepository.findByCompanyId(company.id);

      expect(companyPriceTable).not.toBe(null);
    });

    it('should not be able to create a bulk price list for a company without an expiration date', async () => {
      jest.spyOn(xlsxService, 'readFileWithMultipleTabs').mockResolvedValue([
        [
          {
            servico: 'Service 1',
            codigo_netoffice: '123',
            descricao: 'Description 1',
            valor: 100.0,
            cidade: 'any_city',
            estado: 'any_state'
          }
        ],
        [
          {
            codigo_netoffice: '123',
            custas: 1,
            descricao: 'Description 3',
            valor: 200.0,
            cidade: '',
            estado: 'any_state'
          }
        ]
      ]);

      expect.assertions(2);

      try {
        await priceTableService.bulkCreation(fakeFile, { companyId: company.idNav });
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Table expiration date for company with id = ${company.idNav} not defined`
        );
      }
    });

    it('should not be able to create a bulk price list for a non-existent company', async () => {
      jest.spyOn(xlsxService, 'readFileWithMultipleTabs').mockResolvedValue([
        [
          {
            servico: 'Service 1',
            codigo_netoffice: '123',
            descricao: 'Description 1',
            valor: 100.0,
            cidade: 'any_city',
            estado: 'any_state'
          }
        ],
        [
          {
            codigo_netoffice: '123',
            custas: 1,
            descricao: 'Description 3',
            valor: 200.0,
            cidade: '',
            estado: 'any_state'
          }
        ]
      ]);

      const currentDate = new Date();
      const futureDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);

      expect.assertions(2);

      try {
        await priceTableService.bulkCreation(fakeFile, {
          companyId: 'inexisting_company_id',
          expiredAt: futureDate.toDateString()
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Company with id = inexisting_company_id not found'
        );
      }
    });

    it('should not be possible to create bulk costs for NetOffice code corresponding to a non-existent serviceItem', async () => {
      jest.spyOn(xlsxService, 'readFileWithMultipleTabs').mockResolvedValue([
        [
          {
            servico: 'Service 1',
            codigo_netoffice: '123',
            descricao: 'Description 1',
            valor: 100.0,
            cidade: 'any_city',
            estado: 'any_state'
          }
        ],
        [
          {
            codigo_netoffice: '345',
            custas: 1,
            descricao: 'Description 3',
            valor: 200.0,
            cidade: '',
            estado: ''
          }
        ]
      ]);

      const result = await priceTableService.bulkCreation(fakeFile, {});

      const serviceItems = await fakeServiceItemRepository.findByExternalId('123');

      expect(result.fees.importedQuantity).toBe(1);
      expect(result.fees.notImportedQuantity).toBe(0);
      expect(result.fees.failedImports).toEqual([]);
      expect(result.costs.importedQuantity).toBe(0);
      expect(result.costs.notImportedQuantity).toBe(1);
      expect(result.costs.failedImports).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            data: {
              codigo_netoffice: '345',
              custas: 1,
              descricao: 'Description 3',
              valor: 200.0,
              cidade: '',
              estado: ''
            },
            reason: 'ServiceItem with externalId = 345 not found'
          })
        ])
      );
      expect(serviceItems.serviceItemPrices.length).not.toBe(0);
    });
  });

  describe('updateCase', () => {
    it('should be able to update price table by the given id', async () => {
      const data: IUpdatePriceTableAndItemsDTO = {
        priceTableId: priceTableData.idNav,
        companyPriceTable: {
          id: companyPriceTable.idNav,
          expiredAt: new Date().toDateString()
        },
        serviceItemPrice: {
          id: serviceItemPrice.idNav,
          price: 120
        }
      };

      const updatePriceTable = await priceTableService.update(data);

      expect(updatePriceTable).toStrictEqual(
        expect.objectContaining({
          serviceItemPrice: expect.objectContaining({
            price: 120
          })
        })
      );
    });

    it('should not be able to update the price table with an non-existing price table id', async () => {
      const data: IUpdatePriceTableAndItemsDTO = {
        priceTableId: 'non-existing-price-table',
        companyPriceTable: {
          id: companyPriceTable.idNav,
          expiredAt: new Date().toDateString()
        },
        serviceItemPrice: {
          id: serviceItemPrice.idNav,
          price: 120
        }
      };

      expect.assertions(2);

      try {
        await priceTableService.update(data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Price table with id = non-existing-price-table not found'
        );
      }
    });

    it('should not be able to update the price table with an non-existing company price table id', async () => {
      const data: IUpdatePriceTableAndItemsDTO = {
        priceTableId: priceTableData.idNav,
        companyPriceTable: {
          id: 'non-existing-company-price-table',
          expiredAt: new Date().toDateString()
        },
        serviceItemPrice: {
          id: serviceItemPrice.idNav,
          price: 120
        }
      };

      expect.assertions(2);

      try {
        await priceTableService.update(data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Company price table with id = non-existing-company-price-table not found'
        );
      }
    });

    it('should not be able to update the price table with an non-existing service item price id', async () => {
      const data: IUpdatePriceTableAndItemsDTO = {
        priceTableId: priceTableData.idNav,
        companyPriceTable: {
          id: companyPriceTable.idNav,
          expiredAt: new Date().toDateString()
        },
        serviceItemPrice: {
          id: 'non-existing-service-item-price',
          price: 120
        }
      };

      expect.assertions(2);

      try {
        await priceTableService.update(data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Service Item Price with id = non-existing-service-item-price not found'
        );
      }
    });
  });

  describe('deleteCase', () => {
    it('should be able to delete a price table', async () => {
      const data = await priceTableService.delete(priceTableData.idNav);

      expect(data).toBeUndefined();
    });

    it('should generate an error if the price table is not found', async () => {
      expect.assertions(2);

      try {
        await priceTableService.delete('non-existing-price-table');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Price table with id = non-existing-price-table not found'
        );
      }
    });
  });

  describe('generatePriceTableCase', () => {
    it('should be able to generate a table in xlsx by the given price table id', async () => {
      jest
        .spyOn(fakePriceTableRepository, 'findByIdNavWithServiceItemAndPrices')
        .mockResolvedValue({
          id: priceTableData.id,
          idNav: priceTableData.idNav,
          title: priceTableData.title,
          companyPriceTables: [companyPriceTable],
          serviceItemPrices: [serviceItemPrice],
          serviceItemCostPrices: [],
          createdAt: priceTableData.createdAt,
          updatedAt: priceTableData.updatedAt
        });

      const generatePriceTable = await priceTableService.generatePriceTable(priceTableData.idNav);

      const fileNameRegex = new RegExp(`${priceTableData.title}[\\s\\S]*`);

      expect(generatePriceTable.fileName).toBeDefined();
      expect(generatePriceTable.file).toBeDefined();
      expect(generatePriceTable).toStrictEqual(
        expect.objectContaining({
          fileName: expect.stringMatching(fileNameRegex)
        })
      );
    });

    it('should not be able to generate a table in xlsx with an non-existing price table id', async () => {
      expect.assertions(2);

      try {
        await priceTableService.generatePriceTable('non-existing-price-table');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Price table with id = non-existing-price-table not found'
        );
      }
    });
  });
});
