import type { PriceTable } from 'database';
import type { ICreatePriceTableDTO } from 'src/modules/priceTable/dtos';

export interface IPriceTableRepository {
  create(data: ICreatePriceTableDTO): Promise<PriceTable>;
  findByIdNav(priceTableId: string): Promise<PriceTable | null>;
}
