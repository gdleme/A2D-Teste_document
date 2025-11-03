import type { Cnae, HistoryGovernanceCnae } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryCnaeDTO } from '../../dtos/CreateHistories';
import type { ListHistoryCnaes } from '../../dtos/ListHistoryCnaes.dto';
import type { IUpdateHistoryCnaeDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryCnaesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryCnaes[]>;
  findById(id: string): Promise<HistoryGovernanceCnae | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryCnaeDTO): Promise<HistoryGovernanceCnae & { cnae: Cnae }>;
  update(data: IUpdateHistoryCnaeDTO): Promise<void>;
}
