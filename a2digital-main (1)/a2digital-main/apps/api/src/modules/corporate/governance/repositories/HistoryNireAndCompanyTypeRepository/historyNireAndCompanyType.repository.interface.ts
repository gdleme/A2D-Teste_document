import type { CompanyType, HistoryCompanyType, HistoryNire } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryNireAndCompanyTypeDTO } from '../../dtos/CreateHistories';
import type { CreateHistoryNireDTO } from '../../dtos/CreateHistoryNireDTO';
import type { ListHistoryNireAndCompanyType } from '../../dtos/ListHistoryNireAndCompanyType.dto';
import type { IUpdateHistoryCompanyType, IUpdateHistoryNire } from '../../dtos/UpdateHistories.dto';

export interface IHistoryNireAndCompanyTypesRepository {
  findByNire(nire: string): Promise<HistoryNire | null>;
  findByCompanyTypeId(companyTypeId: string): Promise<HistoryCompanyType | null>;
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryNireAndCompanyType>;
  updateDocument(id: number, documentId: number): Promise<void>;
  findById(id: string): Promise<HistoryNire | null>;
  create(data: ICreateHistoryNireAndCompanyTypeDTO): Promise<{
    historyNire: HistoryNire;
    historyCompanyType: HistoryCompanyType & { companyType: CompanyType };
  }>;
  createNire(createHistoryNireDTO: CreateHistoryNireDTO): Promise<HistoryNire>;
  updateNire(data: IUpdateHistoryNire): Promise<void>;
  updateCompanyType(data: IUpdateHistoryCompanyType): Promise<void>;
}
