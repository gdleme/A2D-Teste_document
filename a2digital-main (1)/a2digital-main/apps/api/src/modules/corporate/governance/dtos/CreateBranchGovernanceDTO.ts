import type { GovernanceAdministratorProfile } from 'database';

export interface CreateBranchGovernanceDTO {
  cityId: number;
  nire: string;
  cnpj: string;
  address: string;
  zipCode: string;
  ownerId: number;
  createdAt: Date;
  legalName: string;
  createdBy: number;
  complement: string;
  amount: number;
  cnaeIds: number[];
  constitutionAt: Date;
  registrationAt: Date;
  cnpjStatusId: number;
  shareCapital: number;
  companyTypeId: number;
  shareCapitalType: number;
  governanceParentId: number;
  administrators: {
    name: string;
    profile: GovernanceAdministratorProfile;
    cnpj: string;
    operatedAt: Date;
  }[];
}
