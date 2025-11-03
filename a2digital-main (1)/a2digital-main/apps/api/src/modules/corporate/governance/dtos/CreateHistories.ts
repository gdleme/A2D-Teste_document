import type {
  CnpjStatuses,
  GovernanceAdministratorProfile,
  StateRegistrationStatus
} from 'database';

export interface ICreateHistoryAddressDTO {
  governanceId: number;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  address: string;
  complement: string;
  zipcode: string;
  cityId: number;
  documentId?: number;
}

export interface ICreateHistoryCnaeDTO {
  governanceId: number;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  code: string;
  title: string;
  documentId?: number;
}

export interface ICreateHistoryBranchDTO {
  governanceId: number;
  cnpj: string;
  nire: string | undefined;
  createdAt: Date;
  createdBy: number;
  address: string;
  complement: string;
  cityId: number;
  zipcode: string;
  activities: string;
  constitutionAt: Date;
  registrationAt: Date;
  documentId?: number | undefined;
}

export interface ICreateHistoryLegalNameDTO {
  governanceId: number;
  createdAt: Date;
  legalName: string;
  createdBy: number;
  operatedAt: Date;
  cnpjStatus: CnpjStatuses;
  documentId?: number;
}

export interface ICreateHistoryLicenseDTO {
  governanceId: number;
  status: string;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  licenseId: number;
  expiredAt: Date;
  documentIds?: number[];
}

export interface ICreateHistoryManagementDTO {
  governanceId: number;
  profile: GovernanceAdministratorProfile;
  name: string;
  operatedAt: Date;
  createdBy: number;
  cnpj?: string;
  leaveDate?: Date;
  termStartDate?: Date;
  termEndDate?: Date;
  documentId?: number;
}

export interface ICreateHistoryPurposeDTO {
  governanceId: number;
  objectPurpose: string;
  objectPurposeAt: Date;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  documentId?: number;
}

export interface ICreateHistoryShareCapitalDTO {
  governanceId: number;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  type: 'POSITIVE' | 'NEGATIVE';
  value: number;
  stock: number;
  holdedStock: number;
  documentId?: number;
}

export interface ICreateHistoryStateRegistrationDTO {
  version?: number;
  governanceId: number;
  stateRegistration: string;
  status: StateRegistrationStatus;
  createdBy: number;
  operatedAt: Date;
  taxRegime?: string;
  documentId?: number;
  companySize?: string;
  registrationStatusAt?: Date;
  mainEconomicActivity?: string;
  stateRegistrationType?: string;
}

export interface ICreateHistoryNireAndCompanyTypeDTO {
  governanceId: number;
  createdAt: Date;
  createdBy: number;
  operatedAt: Date;
  companyType: string;
  nire: string;
  documentId?: number;
}
