import type { HistoryGovernanceLicense } from 'src/modules/governance/entities/HistoryGovernanceLicense';

export interface IHistoryGovernanceLicensesRepository {
  findHistoryGovernanceLicenses(): Promise<HistoryGovernanceLicense[]>;
}
