import type { HistoryGovernanceBranch } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';

import type { ICreateHistoryBranchDTO } from '../../dtos/CreateHistories';
import type { ListHistoryGovernanceBranch } from '../../dtos/ListHistoryGovernanceBranch.dto';
import type { IUpdateHistoryBranch } from '../../dtos/UpdateHistories.dto';

export interface IHistoryGovernanceBranchesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    constitutionAt: ESortTypes;
  }): Promise<ListHistoryGovernanceBranch[]>;
  findById(id: string): Promise<HistoryGovernanceBranch | null>;

  updateDocument(id: number, documentId: number): Promise<void>;
  findByCNPJ(cnpj: string): Promise<HistoryGovernanceBranch | null>;
  create(data: ICreateHistoryBranchDTO): Promise<HistoryGovernanceBranch>;
  update(data: IUpdateHistoryBranch): Promise<void>;
}
