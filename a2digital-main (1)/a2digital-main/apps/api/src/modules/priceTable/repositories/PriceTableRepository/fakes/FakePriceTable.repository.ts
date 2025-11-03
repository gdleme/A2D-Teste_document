import { randomUUID } from 'crypto';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type {
  ICreatePriceTableDTO,
  IListPriceTableFiltersRepositoryDTO,
  IUpdatePriceTableDTO
} from 'src/modules/priceTable/dtos';
import type { PriceTable } from 'src/modules/priceTable/entities/PriceTable.entity';
import type { ICompanyPriceTableRepository } from '../../CompanyPriceTableRepository/ICompanyPriceTable.repository';
import type { IPriceTableRepository } from '../IPriceTable.repository';

export class FakePriceTableRepository implements IPriceTableRepository {
  constructor(
    private companiesRepository: ICompaniesRepository,
    private companyPriceTableRepository: ICompanyPriceTableRepository
  ) {}

  private priceTables: PriceTable[] = [];

  public async create(data: ICreatePriceTableDTO): Promise<PriceTable> {
    const currentDate = new Date();

    const priceTable: PriceTable = {
      id: this.priceTables.length + 1,
      idNav: randomUUID(),
      title: data.title,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };

    this.priceTables.push(priceTable);

    return priceTable;
  }

  public async findByIdNav(priceTableId: string): Promise<PriceTable | null> {
    const priceTable = this.priceTables.find((priceTable) => priceTable.idNav === priceTableId);

    if (!priceTable) {
      return null;
    }

    return priceTable;
  }

  public async findByIdNavWithServiceItemAndPrices(
    priceTableId: string
  ): Promise<PriceTable | null> {
    const priceTable = this.priceTables.find((priceTable) => priceTable.idNav === priceTableId);

    if (!priceTable) {
      return null;
    }

    return priceTable;
  }

  public async findAll(filters: IListPriceTableFiltersRepositoryDTO): Promise<{
    totalCount: number;
    data: PriceTable[];
  }> {
    let priceTables = this.priceTables;

    if (filters.createdAt) {
      const endDate = new Date(
        Date.UTC(
          filters.createdAt.getFullYear(),
          filters.createdAt.getMonth(),
          filters.createdAt.getDate() + 1,
          23,
          59,
          59
        )
      );

      priceTables = priceTables.filter(
        (priceTable) => priceTable.createdAt >= filters.createdAt && priceTable.createdAt <= endDate
      );
    }

    if (filters.expiredAt || filters.document) {
      for (let i = 0; i < priceTables.length; i++) {
        const priceTable = priceTables[i];

        const companyPriceTables = await this.companyPriceTableRepository.findByPriceTableId(
          priceTable.id
        );

        for (let j = 0; j < companyPriceTables.length; j++) {
          const companyPriceTable = companyPriceTables[j];

          const company = await this.companiesRepository.findById(companyPriceTable.companyId);

          companyPriceTables[j] = Object.assign({ ...companyPriceTable }, { company });
        }

        priceTables[i] = Object.assign({ ...priceTable }, { companyPriceTables });
      }

      if (filters.expiredAt) {
        const endDate = new Date(
          Date.UTC(
            filters.expiredAt.getFullYear(),
            filters.expiredAt.getMonth(),
            filters.expiredAt.getDate() + 1,
            23,
            59,
            59
          )
        );

        priceTables = priceTables.filter((priceTable) =>
          priceTable.companyPriceTables.some(
            (companyPriceTable) =>
              companyPriceTable.expiredAt >= filters.expiredAt &&
              companyPriceTable.expiredAt <= endDate
          )
        );
      }

      if (filters.document) {
        priceTables = priceTables.filter((priceTable) =>
          priceTable.companyPriceTables.some(
            (companyPriceTable) => companyPriceTable.company.document === filters.document
          )
        );
      }
    }

    return {
      totalCount: priceTables.length,
      data: priceTables
    };
  }

  public async findOrCreateByTitle(title: string): Promise<PriceTable> {
    const priceTable = this.priceTables.find((priceTable) => priceTable.title === title);

    if (!priceTable) {
      return this.create({ title });
    }

    return priceTable;
  }

  public async findById(priceTableId: number): Promise<PriceTable | null> {
    const priceTable = this.priceTables.find((priceTable) => priceTable.id === priceTableId);

    if (!priceTable) {
      return null;
    }

    return priceTable;
  }

  public async findByTitle(title: string): Promise<PriceTable | null> {
    const priceTable = this.priceTables.find(
      (priceTable) => priceTable.title.toLocaleLowerCase() === title.toLocaleLowerCase()
    );

    if (!priceTable) {
      return null;
    }

    return priceTable;
  }

  public async update(id: string, data: IUpdatePriceTableDTO): Promise<PriceTable> {
    const findIndex = this.priceTables.findIndex((item) => item.idNav === id);

    if (findIndex < 0) return null;

    this.priceTables[findIndex] = Object.assign(this.priceTables[findIndex], data);

    return this.priceTables[findIndex];
  }

  public async delete(priceTableId: number): Promise<void> {
    this.priceTables = this.priceTables.filter((item) => item.id !== priceTableId);
  }
}
