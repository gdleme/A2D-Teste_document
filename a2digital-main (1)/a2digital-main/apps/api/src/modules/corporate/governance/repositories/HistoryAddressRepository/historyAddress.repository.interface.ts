import type { HistoryAddress } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryAddressDTO } from '../../dtos/CreateHistories';
import type { ListHistoryAddress } from '../../dtos/ListHistoryAddress.dto';
import type { IUpdateHistoryAddressDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryAddressesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    sortCreatedAt: ESortTypes;
    sortOperatedAt: ESortTypes;
  }): Promise<ListHistoryAddress[]>;
  findById(id: string): Promise<HistoryAddress | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryAddressDTO): Promise<HistoryAddress>;
  update(data: IUpdateHistoryAddressDTO): Promise<void>;
}
