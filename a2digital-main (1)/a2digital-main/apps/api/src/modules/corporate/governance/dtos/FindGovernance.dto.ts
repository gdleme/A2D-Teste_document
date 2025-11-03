import type {
  City,
  Cnae,
  CnpjStatus,
  CompanyType,
  Country,
  Governance,
  GovernanceAdministrator,
  GovernanceBranch,
  HistoryGovernanceBranch,
  HistoryGovernanceLicense,
  HistoryMunicipalRegistration,
  HistoryStateRegistration,
  License,
  State,
  User
} from 'database';

export type FindGovernanceResponse = Governance & {
  cnpjStatus: CnpjStatus;
  city: City & {
    state: State & {
      country: Country;
    };
  };
  companyType: CompanyType;
  owner: { idNav: string; name: string };
  cnaes: IFindGovernanceResponseCnae[];
  branches: IFindGovernanceResponseGovernanceBranch[];
  governanceAdministrators: GovernanceAdministrator[];
  governanceNotificationRecipient: { email: string }[];
  historyGovernanceLicenses: IFindGovernanceResponseLicenses[];
  historyMunicipalRegistrations?: HistoryMunicipalRegistration[];
  governanceParent?: { idNav: string; legalName: string; cnpj: string };
  childGovernances: (Governance & { city: City & { state: State } })[];
  historyStateRegistrations?: HistoryStateRegistration[];
  historyGovernanceBranches?: (HistoryGovernanceBranch & { city: City & { state: State } })[];
};

export type IFindGovernanceResponseCnae = {
  cnae: Cnae;
};

export type IFindGovernanceResponseGovernanceBranch = GovernanceBranch & {
  city: City & {
    state: State;
  };
};

export type IFindGovernanceResponseLicenses = HistoryGovernanceLicense & {
  license: License;
};

export type IFindByIdWithChildGovernancesResponse = {
  childGovernances: (Governance & {
    city: City & { state: State & { country: Country } };
    createdByUser: Partial<User>;
    updatedByUser: Partial<User>;
  })[];
  historyGovernanceBranches: (HistoryGovernanceBranch & {
    city: City & { state: State & { country: Country } };
    createdByUser: Partial<User>;
    editedByUser: Partial<User>;
  })[];
} & Governance;
