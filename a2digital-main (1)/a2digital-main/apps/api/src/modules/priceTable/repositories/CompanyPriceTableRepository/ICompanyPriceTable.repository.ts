import type { ICreateCompanyPriceTableDTO, IUpdateCompanyPriceTableDTO } from '../../dtos';
import type { CompanyPriceTable } from '../../entities/CompanyPriceTable.entity';

export interface ICompanyPriceTableRepository {
  create(data: ICreateCompanyPriceTableDTO): Promise<CompanyPriceTable>;
  findByCompanyId(companyId: number): Promise<CompanyPriceTable | null>;
  findByPriceTableId(priceTableId: number): Promise<CompanyPriceTable[]>;
  findByIdNav(companyPriceTableId: string): Promise<CompanyPriceTable | null>;
  update(
    companyPriceTableId: string,
    data: IUpdateCompanyPriceTableDTO
  ): Promise<CompanyPriceTable>;
  deleteMany(priceTableId: number): Promise<void>;
}
