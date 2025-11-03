import type { Company } from '@/schemas/Company';

export interface ListGovernance {
  id: string;
  legal_name: string;
  status: string;
  cnpj: string;
  address: string;
  city: { id: string; name: string };
  state: { id: string; name: string };
  country: { id: string; name: string };
  company?: { id: string; name: string };
  governance_parent: { id: string; legalName: string; cnpj: string } | null;
  state_registration: string | { id: string; state_registration: string; status: string } | null;
  is_active: boolean;
  is_active_state_registration: boolean;
  is_active_state_registration_at: Date | null;
  is_active_municipal_registration: boolean;
  is_active_municipal_registration_at: Date | null;
  updated_at: string;
  created_at: string;
}

export const HistoryStateRegistrationStatusPT = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
  DOWNLOADED: 'Baixado'
};

export interface Governance {
  id: string;
  legal_name: string;
  cnpj: string;
  status: string | null;
  share_capital: string;
  street_address: string;
  city: string;
  state: string;
  country: string;
  company: Company | null;
  company_type: string | null;
  zip_code: string;
  constitution_at: string;
  registration_at: string;
  notification_recipients: string[];
  state_registration: string | null;
  nire: string | null;
  dissolution_at: string | null;
  purpose: string;
  cnae: string;
  management: { id: string; profile: string; name: string }[];
  branches: {
    id: string;
    cnpj: string;
    street_address: string;
    city: string;
    state: string;
    created_at: Date;
    is_governance_parent: boolean;
  }[];
  licenses: { id: string; title: string; expired_at: Date; created_at: Date }[];
  state_registrations: HistoryStateRegistration[];
  municipal_registrations: HistoryMunicipalRegistration[];
  is_active_state_registration: boolean;
  is_active_state_registration_at: Date | null;
  is_active_municipal_registration: boolean;
  is_active_municipal_registration_at: Date | null;
  updated_at: string;
  created_at: string;
}

enum EHistoryEStateRegistrationStatuses {
  CLOSED = 'Fechado',
  ACTIVE = 'Ativo',
  NONE = 'Nenhum',
  SUSPENDED = 'Suspenso'
}

export interface HistoryMunicipalRegistration {
  id: string;
  municipal_registration: string;
  status: string;
  contact: string;
  document?: { id: string; url: string };
  counter_data: string;
  created_at: Date;
  updated_at: Date;
}

export interface GetGovernance {
  id: string;
  cnpj: string;
  legal_name: string;
  nire: string;
  stocks: any;
  purpose: any;
  address: string;
  is_active: boolean;
  purpose_at: any;
  complement: string;
  holded_stock: any;
  share_capital: number;
  state_registration: any;
  status: string;
  is_active_state_registration: boolean;
  is_active_state_registration_at: any;
  is_active_municipal_registration: boolean;
  is_active_municipal_registration_at: any;
}

export interface HistoryStateRegistration {
  id: string;
  state_registration: string;
  status: EHistoryEStateRegistrationStatuses;
  document: { idNav: string; url: string } | null;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  company_size: string;
  main_economic_activity: string;
  registration_status_at: string;
  state_registration_type: string;
  tax_regime: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryLegalName {
  id: string;
  history_cnpj_status_id: string;
  cnpj_status_id: string;
  legal_name: string;
  status: string;
  document: { idNav: string; url: string } | null;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryLicense {
  id: string;
  title: string;
  documents: { id: string; title: string; url: string }[] | [];
  document: { id: string; title: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  days_before_notification: number[];
  institution: { id: string; title: string };
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export enum EGovernanceAdministratorProfile {
  SOCIO = 'Sócio',
  SOCIO_ADMINISTRADOR = 'Sócio - Administrador',
  DIRETOR = 'Diretor'
}

export interface HistoryManagement {
  id: string;
  name: string;
  cnpj: string;
  status: 'Inativo' | 'Ativo';
  leave_date: string | null;
  profile: EGovernanceAdministratorProfile;
  term_end_date: string;
  term_start_date: string;
  document: { idNav: string; title: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryAddress {
  id: string;
  street_address: string;
  zip_code: string;
  complement: string;
  city: {
    id: string;
    name: string;
  };
  state: {
    id: string;
    name: string;
  };
  country: {
    id: string;
    name: string;
  };
  document: { id: string; idNav: string; url: string; name: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryPurpose {
  id: string;
  object_purpose: string;
  object_purpose_at: string | null;
  document: { idNav: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryBranch {
  id: string;
  cnpj: string;
  street_address: string;
  legal_name: string;
  city: {
    id: string;
    name: string;
  };
  state: {
    id: string;
    name: string;
  };
  country: {
    id: string;
    name: string;
  };
  nire: string;
  purpose: string;
  complement: string;
  zip_code: string;
  registration_at: string;
  dissolution_at: string;
  constitution_at: string;
  document: string | null;
  expired_at: string;
  updated_at: string;
  created_at: string;
  edited_at: string;
  is_governance: boolean;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryCnae {
  id: string;
  cnae: string;
  code: string;
  document: { idNav: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryNireAndCompanyType {
  id: string;
  history_company_type_id: string;
  nire: string;
  company_type: string;
  document: { idNav: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface HistoryShareCapital {
  id: string;
  share_capital_type: string;
  amount: number;
  stock: number;
  holded_stock: number;
  updated_stock: number;
  document: { idNav: string; url: string } | null;
  expired_at: string;
  updated_at: string;
  operated_at: string;
  created_at: string;
  edited_at: string;
  created_by_user: {
    id: string;
    name: string;
  };
  edited_by_user: {
    id: string;
    name: string;
  } | null;
}

export interface ExtractBranches {
  id: string;
  date: string;
  operation: string;
  address: string;
  cnpj: string;
}

export interface ExtractManagement {
  id: string;
  date: string;
  operation: string;
  name: string;
  cnpj: string;
}

export interface ExtractLicense {
  id: string;
  date: string;
  operation: string;
  license: string;
}

export interface CustomerGovernanceLicense {
  id: string;
  title: string;
  operated_at: string;
  expired_at: string;
  institution: string;
  governance: {
    id: string;
    title: string;
    cnpj: string;
    city: { id: string; name: string };
    state: { id: string; name: string };
    governanceParent: { id: string; title: string; cnpj: string };
  };
  days_before_notification: number[];
  documents: Document[];
  created_at: string;
  status: string;
  updated_at: string;
}

export interface Document {
  id: string;
  title: string;
}

export interface GovernanceWithStateRegistration {
  id: string;
  legal_name: string;
  cnpj: string;
  state_registration: string | null;
  status_state_registration: string | null;
  registration_status_at: string | null;
  company: { id: string; name: string };
  is_active_state_registration: boolean;
  is_active_state_registration_at: Date | null;
  created_at: string;
  updated_at: string;
}
