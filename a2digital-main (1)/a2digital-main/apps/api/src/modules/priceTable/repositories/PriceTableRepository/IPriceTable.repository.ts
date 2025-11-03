import type {
  ICreatePriceTableDTO,
  IListPriceTableFiltersRepositoryDTO,
  IUpdatePriceTableDTO
} from '../../dtos';
import type { PriceTable } from '../../entities/PriceTable.entity';

export interface IPriceTableRepository {
  create(data: ICreatePriceTableDTO): Promise<PriceTable>;
  findByIdNav(priceTableId: string): Promise<PriceTable | null>;
  findByIdNavWithServiceItemAndPrices(priceTableId: string): Promise<PriceTable | null>;
  findAll(filters: IListPriceTableFiltersRepositoryDTO): Promise<{
    totalCount: number;
    data: PriceTable[];
  }>;
  findOrCreateByTitle(title: string): Promise<PriceTable>;
  findById(priceTableId: number): Promise<PriceTable | null>;
  findByTitle(title: string): Promise<PriceTable | null>;
  update(id: string, data: IUpdatePriceTableDTO): Promise<PriceTable>;
  delete(priceTableId: number): Promise<void>;
}
