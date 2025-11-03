import type { HistoryGovernanceLicense, License } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { ICreateHistoryLicenseDTO } from '../../dtos/CreateHistories';
import type { ListHistoryLicense } from '../../dtos/ListHistoryLicense.dto';
import type { IUpdateHistoryLicenseDTO } from '../../dtos/UpdateHistories.dto';

export interface IHistoryLicensesRepository {
  listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryLicense[]>;

  listByCompanyId(filters: { companyId: number; search?: string }): Promise<
    HistoryGovernanceLicense[]
  >;
  findById(id: string): Promise<HistoryGovernanceLicense | null>;
  updateDocument(id: number, documentId: number): Promise<void>;
  create(data: ICreateHistoryLicenseDTO): Promise<HistoryGovernanceLicense & { license: License }>;
  update(data: IUpdateHistoryLicenseDTO): Promise<void>;
}
