import type { HistoryShareCapital } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryShareCapitalDTO } from '../../dtos/CreateHistories';
import type { ListHistoryShareCapital } from '../../dtos/ListHistoryShareCapital.dto';
import type { IUpdateHistoryShareCapitalDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryShareCapitalsRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryShareCapital[]>;
  findById(id: string): Promise<HistoryShareCapital | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryShareCapitalDTO): Promise<HistoryShareCapital>;
  update(data: IUpdateHistoryShareCapitalDTO): Promise<void>;
}
