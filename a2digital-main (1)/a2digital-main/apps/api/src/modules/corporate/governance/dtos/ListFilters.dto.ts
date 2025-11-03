import type {
  Company,
  Governance,
  HistoryMunicipalRegistration,
  HistoryStateRegistration,
  User
} from 'database';

export interface ListFilters {
  per?: number;
  page?: number;
  cnpj?: string;
  companyId?: string;
  user?: Partial<User>;
}

export type ListGovernanceResponse = Governance & {
  cnpjStatus: { title: string };
  owner?: { idNav: string; name: string };
  historyStateRegistrations?: HistoryStateRegistration[];
  historyMunicipalRegistrations?: HistoryMunicipalRegistration[];
  governanceParent?: { idNav: string; legalName: string; cnpj: string };
  childGovernances?: Partial<ListGovernanceResponse>[];
  city?: {
    idNav: string;
    name: string;
    state?: { idNav: string; name: string; country: { idNav: string; name: string } };
  };
};

export type ListAllGovernanceWithHistoryStateRegistration = Governance & {
  owner: Company;
  historyStateRegistrations: HistoryStateRegistration[];
};
