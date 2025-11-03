import type {
  GovernanceAdministratorProfile,
  ShareCapitalType,
  StateRegistrationStatus
} from 'database';

export interface IUpdateLegalNameDTO {
  id: number;
  legalName: string;
  version: number;
  editedBy: number;
  operatedAt: Date;
}

export interface IUpdateCnpjStatusDTO {
  id: number;
  cnpjStatusId: number;
  operatedAt: Date;
  editedBy: number;
  version: number;
}

export interface IUpdateHistoryLicenseDTO {
  id: number;
  operatedAt: Date;
  expiredAt: Date;
  version: number;
  editedBy: number;
  licenseId: number;
  documentIds: number[];
}

export interface IUpdateHistoryManagementDTO {
  id: number;
  profile: GovernanceAdministratorProfile;
  name: string;
  cnpj?: string;
  leaveDate?: Date;
  termStartDate?: Date;
  termEndDate?: Date;
  operatedAt: Date;
  editedBy: number;
  version: number;
}

export interface IUpdateHistoryNire {
  id: number;
  nire: string;
  editedBy: number;
  operatedAt: Date;
  version: number;
}

export interface IUpdateHistoryCompanyType {
  id: number;
  companyType: string;
  editedBy: number;
  operatedAt: Date;
  version: number;
}

export interface IUpdateHistoryBranch {
  id: number;
  cnpj: string;
  editedBy: number;
  address: string;
  cityId: number;
  nire: string;
  zipCode: string;
  purpose: string;
  complement: string;
  constitutionAt: Date;
  registrationAt: Date;
  version: number;
}

export interface IUpdateHistoryCnaeDTO {
  id: number;
  operatedAt: Date;
  code: string;
  title: string;
  editedBy: number;
  version: number;
}

export interface IUpdateHistoryPurposeDTO {
  id: number;
  objectPurpose: string;
  editedBy: number;
  operatedAt: Date;
  version: number;
}

export interface IUpdateHistoryAddressDTO {
  id: number;
  operatedAt: Date;
  address: string;
  complement: string;
  zipCode: string;
  cityId: number;
  editedBy: number;
  version: number;
}

export interface IUpdateHistoryShareCapitalDTO {
  id: number;
  type: ShareCapitalType;
  amount: number;
  stock: number;
  holdedStock: number;
  version: number;
  operatedAt: Date;
  editedBy: number;
}

export interface IUpdateStateRegistrationDTO {
  id: number;
  stateRegistration: string;
  status: StateRegistrationStatus;
  editedBy: number;
  operatedAt: Date;
  version: number;
}
