import type { CnpjStatus, HistoryCnpjStatus, HistoryLegalName } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryLegalNameDTO } from '../../dtos/CreateHistories';
import type { ListHistoryLegalNameResponse } from '../../dtos/ListHistoryLegalName.dto';
import type { IUpdateCnpjStatusDTO, IUpdateLegalNameDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryLegalNamesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryLegalNameResponse>;
  findLegalNameById(id: string): Promise<HistoryLegalName | null>;
  findCnpjStatusById(id: string): Promise<HistoryCnpjStatus | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryLegalNameDTO): Promise<{
    historyLegalName: HistoryLegalName;
    historyCnpjStatus: HistoryCnpjStatus & { cnpjStatus: CnpjStatus };
  }>;
  updateLegalName(data: IUpdateLegalNameDTO): Promise<void>;
  updateCnpjStatus(data: IUpdateCnpjStatusDTO): Promise<void>;
}
