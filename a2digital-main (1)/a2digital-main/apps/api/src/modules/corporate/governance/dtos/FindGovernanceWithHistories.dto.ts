import type {
  City,
  Cnae,
  CnpjStatus,
  Country,
  Governance,
  HistoryAddress,
  HistoryCnpjStatus,
  HistoryCompanyType,
  HistoryGovernanceAdministrator,
  HistoryGovernanceBranch,
  HistoryGovernanceCnae,
  HistoryGovernanceLicense,
  HistoryLegalName,
  HistoryNire,
  HistoryObjectPurpose,
  HistoryShareCapital,
  HistoryStateRegistration,
  License,
  State
} from 'database';

export type IFindGovernanceWithHistories = Governance & {
  cnpjStatus: CnpjStatus;
  historyAddresses: Array<
    HistoryAddress & {
      city: City & {
        state: State & {
          country: Country;
        };
      };
    }
  >;
  historyCnpjStatus: Array<
    HistoryCnpjStatus & {
      cnpjStatus: CnpjStatus;
    }
  >;
  historyCompanyTypes: HistoryCompanyType[];
  historyGovernanceAdministrator: HistoryGovernanceAdministrator[];
  historyGovernanceBranches: Array<
    HistoryGovernanceBranch & {
      city: City & {
        state: State & {
          country: Country;
        };
      };
    }
  >;
  historyGovernanceCnaes: Array<
    HistoryGovernanceCnae & {
      cnae: Cnae;
    }
  >;
  historyGovernanceLicenses: Array<HistoryGovernanceLicense & { license: License }>;
  historyLegalNames: HistoryLegalName[];
  historyNires: HistoryNire[];
  historyObjectPurpose: HistoryObjectPurpose[];
  historyShareCapitals: HistoryShareCapital[];
  historyStateRegistrations: HistoryStateRegistration[];
};
