import type { Company, HistoryGovernanceLicense, Institution, Task } from 'database';
import type { ListGovernanceResponse } from 'src/modules/corporate/governance/dtos/ListFilters.dto';
import type { IListProjectResponse } from 'src/modules/projects/dtos/ListProjectFilters.dto';

export interface DashboardCustomerDTO {
  projects: IListProjectResponse[];
  tasks: DashboardCustomerTaskDTO[];
  governances: ListGovernanceResponse[];
  company: Company;
  licenses: HistoryGovernanceLicense[];
}

export type DashboardCustomerTaskDTO = Task & {
  institution: Institution;
};
