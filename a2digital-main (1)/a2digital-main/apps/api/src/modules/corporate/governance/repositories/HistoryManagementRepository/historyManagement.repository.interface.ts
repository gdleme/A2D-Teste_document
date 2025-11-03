import type { HistoryGovernanceAdministrator } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryManagementDTO } from '../../dtos/CreateHistories';
import type { ListHistoryManagement } from '../../dtos/ListHistoryManagement.dto';
import type { IUpdateHistoryManagementDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryManagementsRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    startAt?: string;
    endAt?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryManagement[]>;
  findById(id: string): Promise<HistoryGovernanceAdministrator | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryManagementDTO): Promise<HistoryGovernanceAdministrator>;
  update(data: IUpdateHistoryManagementDTO): Promise<void>;
}
