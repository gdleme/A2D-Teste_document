import type { HistoryObjectPurpose } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryPurposeDTO } from '../../dtos/CreateHistories';
import type { ListHistoryPurpose } from '../../dtos/ListHistoryPurpose.dto';
import type { IUpdateHistoryPurposeDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryPurposesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryPurpose[]>;
  findById(id: string): Promise<HistoryObjectPurpose | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryPurposeDTO): Promise<HistoryObjectPurpose>;
  update(data: IUpdateHistoryPurposeDTO): Promise<void>;
}
