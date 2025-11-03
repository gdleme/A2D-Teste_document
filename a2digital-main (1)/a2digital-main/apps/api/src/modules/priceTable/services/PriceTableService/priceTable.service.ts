import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { City } from 'database';
import type { State } from 'src/modules/addresses/entities/State.entity';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { ICountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/ICountries.repository';
import type { IStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/IStates.repository';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICreateServiceItemCostDTO } from 'src/modules/kits/dtos';
import type { ICreateServiceItemDTO } from 'src/modules/kits/dtos/ICreateServiceItem.dto';
import type {
  IKitRepository,
  IServiceItemCostPriceRepository,
  IServiceItemCostRepository,
  IServiceItemPriceRepository,
  IServiceItemRepository
} from 'src/modules/kits/repositories';
import { formatDateToCustomFormat } from 'src/shared/utils/date.utils';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type {
  CostDTO,
  FeesDTO,
  IBulkCreationCompanyPriceTableDTO,
  IBulkCreationPriceTable,
  IBulkCreationServiceItemCostPriceErrorDTO,
  IBulkCreationServiceItemPriceDTO,
  IBulkCreationServiceItemPriceErrorDTO,
  IListPriceTableFiltersRepositoryDTO,
  IUpdatePriceTableAndItemsDTO
} from '../../dtos';
import type { PriceTable } from '../../entities/PriceTable.entity';
import type { ICompanyPriceTableRepository } from '../../repositories/CompanyPriceTableRepository/ICompanyPriceTable.repository';
import type { IPriceTableRepository } from '../../repositories/PriceTableRepository/IPriceTable.repository';

@Injectable()
export class PriceTableService {
  constructor(
    @Inject(XlsxService)
    private readonly xlsxService: XlsxService,
    @Inject('ICompaniesRepository')
    private companiesRepository: ICompaniesRepository,
    @Inject('IPriceTableRepository')
    private priceTableRepository: IPriceTableRepository,
    @Inject('ICompanyPriceTableRepository')
    private companyPriceTableRepository: ICompanyPriceTableRepository,
    @Inject('IKitRepository')
    private kitRepository: IKitRepository,
    @Inject('IServiceItemRepository')
    private serviceItemRepository: IServiceItemRepository,
    @Inject('IServiceItemPriceRepository')
    private serviceItemPriceRepository: IServiceItemPriceRepository,
    @Inject('IServiceItemCostRepository')
    private serviceItemCostRepository: IServiceItemCostRepository,
    @Inject('IServiceItemCostPriceRepository')
    private serviceItemCostPriceRepository: IServiceItemCostPriceRepository,
    @Inject('ICitiesRepository')
    private citiesRepository: ICitiesRepository,
    @Inject('IStatesRepository')
    private statesRepository: IStatesRepository,
    @Inject('ICountriesRepository')
    private countriesRepository: ICountriesRepository
  ) {}

  async listAll(filters: IListPriceTableFiltersRepositoryDTO): Promise<{
    totalCount: number;
    data: PriceTable[];
  }> {
    return this.priceTableRepository.findAll(filters);
  }

  async findById(id: string): Promise<PriceTable> {
    const priceTable = await this.priceTableRepository.findByIdNavWithServiceItemAndPrices(id);

    if (!priceTable) {
      throw new NotFoundException(`Price table with id = ${id} not found`);
    }

    return priceTable;
  }

  async bulkCreation(
    file: Express.Multer.File,
    data: IBulkCreationCompanyPriceTableDTO
  ): Promise<IBulkCreationPriceTable> {
    const table = await this.xlsxService.readFileWithMultipleTabs(file);

    if (data.companyId && !data.expiredAt) {
      throw new BadRequestException(
        `Table expiration date for company with id = ${data.companyId} not defined`
      );
    }

    const company = data.companyId
      ? await this.companiesRepository.findByIdNav(data.companyId)
      : null;

    if (data.companyId && !company) {
      throw new NotFoundException(`Company with id = ${data.companyId} not found`);
    }

    const priceTableTitle = company ? company.name : 'standard';

    const priceTable = await this.priceTableRepository.findOrCreateByTitle(priceTableTitle);

    if (company) {
      await this.companyPriceTableRepository.create({
        companyId: company.id,
        priceTableId: priceTable.id,
        expiredAt: new Date(data.expiredAt),
        createdAt: data.createdAt ? new Date(data.createdAt) : new Date()
      });
    }

    const country = await this.countriesRepository.findOrCreateByName('BRASIL');

    const errors: IBulkCreationServiceItemPriceErrorDTO[] = [];

    for (let i = table[0].length - 1; i >= 0; i--) {
      const item: FeesDTO = table[0][i];

      const service = await this.kitRepository.findOrCreateByTitle(item.servico);

      const serviceItemData: ICreateServiceItemDTO = {
        title: item.descricao,
        externalId: item.codigo_netoffice.toString(),
        serviceId: service.id
      };

      const serviceItem =
        await this.serviceItemRepository.findOrCreateByExternalId(serviceItemData);

      const address: City | State | null = item.cidade
        ? await this.citiesRepository.findOrCreateCityAndStateByName(
            item.cidade,
            item.estado,
            country.id
          )
        : item.estado
          ? await this.statesRepository.findOrCreateByNameAndCountry(item.estado, country.id)
          : null;

      const cityId = address && 'stateId' in address ? address.id : null;
      const stateId =
        address && 'stateId' in address ? address.stateId : address ? address.id : null;

      await this.serviceItemPriceRepository.createOrUpdateByFilters({
        serviceItemId: serviceItem.id,
        priceTableId: priceTable.id,
        price: Number(item.valor),
        cityId,
        stateId
      });
    }

    const errorsServiceItemCostPrice: IBulkCreationServiceItemCostPriceErrorDTO[] = [];

    for (let i = table[1].length - 1; i >= 0; i--) {
      const item: CostDTO = table[1][i];

      const serviceItem = await this.serviceItemRepository.findByExternalId(
        item.codigo_netoffice.toString()
      );

      if (!serviceItem) {
        errorsServiceItemCostPrice.push({
          reason: `ServiceItem with externalId = ${item.codigo_netoffice} not found`,
          data: item
        });

        table[1].splice(i, 1);

        continue;
      }

      const serviceItemCostData: ICreateServiceItemCostDTO = {
        serviceItemId: serviceItem.id,
        title: item.descricao,
        externalId: item.custas.toString()
      };

      const serviceItemCost =
        await this.serviceItemCostRepository.findOrCreateByServiceItemAndTitle(serviceItemCostData);

      const address: City | State | null = item.cidade
        ? await this.citiesRepository.findOrCreateCityAndStateByName(
            item.cidade,
            item.estado,
            country.id
          )
        : item.estado
          ? await this.statesRepository.findOrCreateByNameAndCountry(item.estado, country.id)
          : null;

      const cityId = address && 'stateId' in address ? address.id : null;
      const stateId =
        address && 'stateId' in address ? address.stateId : address ? address.id : null;

      await this.serviceItemCostPriceRepository.createOrUpdateByFilters({
        serviceItemCostsId: serviceItemCost.id,
        priceTableId: priceTable.id,
        price: Number(item.valor),
        cityId,
        stateId
      });
    }

    await this.priceTableRepository.update(priceTable.idNav, { updatedAt: new Date() });

    const fees: IBulkCreationServiceItemPriceDTO = {
      importedQuantity: table[0].length,
      notImportedQuantity: errors.length,
      failedImports: errors
    };

    const costs: IBulkCreationServiceItemPriceDTO = {
      importedQuantity: table[1].length,
      notImportedQuantity: errorsServiceItemCostPrice.length,
      failedImports: errorsServiceItemCostPrice
    };

    const result: IBulkCreationPriceTable = {
      fees,
      costs
    };

    return result;
  }

  async update(data: IUpdatePriceTableAndItemsDTO) {
    const priceTable = await this.priceTableRepository.findByIdNav(data.priceTableId);

    if (!priceTable) {
      throw new NotFoundException(`Price table with id = ${data.priceTableId} not found`);
    }

    const companyPriceTable = data.companyPriceTable
      ? await this.companyPriceTableRepository.findByIdNav(data.companyPriceTable.id)
      : undefined;

    if (data.companyPriceTable && !companyPriceTable) {
      throw new NotFoundException(
        `Company price table with id = ${data.companyPriceTable.id} not found`
      );
    }

    const serviceItemPrice = data.serviceItemPrice
      ? await this.serviceItemPriceRepository.findByIdNav(data.serviceItemPrice.id)
      : null;

    if (data.serviceItemPrice && !serviceItemPrice) {
      throw new NotFoundException(
        `Service Item Price with id = ${data.serviceItemPrice.id} not found`
      );
    }

    const serviceItemPricePromise =
      serviceItemPrice && serviceItemPrice.price !== data.serviceItemPrice.price
        ? this.serviceItemPriceRepository.update(serviceItemPrice.idNav, {
            price: Number(data.serviceItemPrice.price)
          })
        : null;

    const serviceItemCostPricePromise =
      data.serviceItemCostPrices && data.serviceItemCostPrices.length !== 0
        ? Promise.all(
            data.serviceItemCostPrices.map(async (serviceItemCostPrice) => {
              let costPrice = await this.serviceItemCostPriceRepository.findByIdNav(
                serviceItemCostPrice.id
              );

              if (!costPrice) {
                return null;
              }

              if (serviceItemCostPrice.price !== costPrice.price) {
                costPrice = await this.serviceItemCostPriceRepository.update({
                  id: costPrice.idNav,
                  price: Number(serviceItemCostPrice.price)
                });
              } else {
                return null;
              }

              return costPrice;
            })
          )
        : [];

    const splitExpirationDate = data.companyPriceTable.expiredAt
      ? data.companyPriceTable.expiredAt.split('/')
      : null;

    const newExpirationDate = splitExpirationDate
      ? new Date(`${splitExpirationDate[2]}-${splitExpirationDate[1]}-${splitExpirationDate[0]}`)
      : null;

    const companyPriceTablePromise = companyPriceTable
      ? this.companyPriceTableRepository.update(companyPriceTable.idNav, {
          expiredAt: newExpirationDate
            ? new Date(newExpirationDate.setDate(newExpirationDate.getDate() + 1))
            : companyPriceTable.expiredAt,
          updatedAt: new Date()
        })
      : null;

    const priceTablePromise = this.priceTableRepository.update(priceTable.idNav, {
      updatedAt: new Date()
    });

    const filteredServiceItemCostPrice = (await serviceItemCostPricePromise).filter(Boolean);

    const [
      updateServiceItemPrice,
      updateServiceItemCostPrice,
      updateCompanyPriceTable,
      updatePriceTable
    ] = await Promise.all([
      serviceItemPricePromise,
      filteredServiceItemCostPrice,
      companyPriceTablePromise,
      priceTablePromise
    ]);

    return {
      priceTable: updatePriceTable,
      companyPriceTable: updateCompanyPriceTable ? updateCompanyPriceTable : null,
      serviceItemPrice: updateServiceItemPrice ? updateServiceItemPrice : null,
      serviceItemCostPrices: updateServiceItemCostPrice
    };
  }

  async delete(priceTableId: string) {
    const [priceTable, companyPriceTable] = await Promise.all([
      this.priceTableRepository.findByIdNav(priceTableId),
      this.companyPriceTableRepository.findByIdNav(priceTableId)
    ]);

    const priceId = priceTable
      ? priceTable.id
      : companyPriceTable
        ? companyPriceTable.priceTableId
        : null;

    if (!priceId) {
      throw new NotFoundException(`Price table with id = ${priceTableId} not found`);
    }

    await Promise.all([
      this.companyPriceTableRepository.deleteMany(priceId),
      this.serviceItemCostPriceRepository.deleteMany(priceId),
      this.serviceItemPriceRepository.deleteMany(priceId)
    ]);

    await this.priceTableRepository.delete(priceId);
  }

  async generatePriceTable(priceTableId: string): Promise<{ fileName: string; file: Buffer }> {
    const priceTable =
      await this.priceTableRepository.findByIdNavWithServiceItemAndPrices(priceTableId);

    if (!priceTable) {
      throw new NotFoundException(`Price table with id = ${priceTableId} not found`);
    }

    const feesData = priceTable.serviceItemPrices.map((serviceItemPrice) => [
      serviceItemPrice.serviceItem?.externalId || '',
      serviceItemPrice.serviceItem?.title || '',
      String(serviceItemPrice.price) || '-',
      serviceItemPrice.city?.name || '',
      serviceItemPrice.state?.name || ''
    ]);

    const costsData = priceTable.serviceItemCostPrices.map((serviceItemCostPrice) => [
      priceTable.serviceItemPrices.find(
        (serviceItemPrice) =>
          serviceItemCostPrice.serviceItemCost.serviceItemId === serviceItemPrice.serviceItemId
      ).serviceItem?.externalId,
      serviceItemCostPrice.serviceItemCost?.externalId || '',
      serviceItemCostPrice.serviceItemCost?.title || '',
      String(serviceItemCostPrice.price) || '-',
      serviceItemCostPrice.city?.name || '',
      serviceItemCostPrice.state?.name || ''
    ]);

    const sheetFees = {
      name: 'Honorários',
      columns: ['servico', 'codigo_netoffice', 'descricao', 'valor', 'cidade', 'estado'],
      data: feesData
    };

    const sheetCosts = {
      name: 'Custas',
      columns: ['codigo_netoffice', 'custas', 'descricao', 'valor', 'cidade', 'estado'],
      data: costsData
    };

    const file = await this.xlsxService.generateExcelWithMultipleSheets([sheetFees, sheetCosts]);

    const currentDate = new Date();

    const formattedDate = formatDateToCustomFormat(currentDate);

    return {
      fileName: `${priceTable.title}-price-table-${formattedDate}`,
      file
    };
  }
}
