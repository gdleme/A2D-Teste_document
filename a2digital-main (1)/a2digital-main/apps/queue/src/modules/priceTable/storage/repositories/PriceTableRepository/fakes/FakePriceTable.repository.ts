import { randomUUID } from 'crypto';
import type { PriceTable } from 'database';
import type { ICreatePriceTableDTO } from 'src/modules/priceTable/dtos';
import type { IPriceTableRepository } from '../IPriceTable.repository';

export class FakePriceTableRepository implements IPriceTableRepository {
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
}
