import type { HistoryStateRegistration } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import type { ICreateHistoryStateRegistrationDTO } from '../../dtos/CreateHistories';
import type { ListHistoryStateRegistration } from '../../dtos/ListHistoryStateRegistration.dto';
import type { IUpdateStateRegistrationDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryStateRegistrationsRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryStateRegistration[]>;
  findById(id: string): Promise<HistoryStateRegistration | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryStateRegistrationDTO): Promise<HistoryStateRegistration>;
  update(data: IUpdateStateRegistrationDTO): Promise<void>;
  findByGovernanceIdAndStateRegistration(
    governanceId: number,
    stateRegistration: string
  ): Promise<HistoryStateRegistration | null>;
}
