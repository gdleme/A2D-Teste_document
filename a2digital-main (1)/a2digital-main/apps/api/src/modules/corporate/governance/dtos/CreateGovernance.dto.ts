import type { GovernanceAdministratorProfile } from 'database';
import type { Company } from 'src/modules/serPro/entities/domain/company';

export interface CreateGovernanceDTO {
  company: Company;
  companyId: number;
  createdBy: number;
  companyTypeId: number;
  cnpjStatusId: number;
  governanceParentId: number;
  cnaeIds: number[];
  administrators: Array<{
    name: string;
    cnpj: string | undefined;
    profile: GovernanceAdministratorProfile;
  }>;
  cityId?: number;
  stateId?: number;
  countryId?: number;
  notificationRecipients: string[];
}
