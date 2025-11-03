import type {
  HubspotDealQuote,
  Log,
  PaymentMethod,
  ProjectCommercial,
  Squad,
  User
} from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyDepartmentProject } from 'src/modules/companies/entities/CompanyDepartmentProject.entity';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import type { UserProject } from './UserProject';

export interface Project {
  id: number;
  idNav: string;
  externalId: string;
  title: string;
  comercialTicketNumber: string;
  companyId: number;
  company?: Company;
  userCompanyProject?: UserProject;
  estimatedAt: Date;
  pending: boolean;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  squad?: Partial<Squad> | null;
  paymentMethod?: Partial<PaymentMethod> | null;
  userProjects?: UserProject[];
  _count?: Record<string, unknown>;
  logs?: Log[];
  companyDepartmentProjects?: CompanyDepartmentProject[];
  scopes?: Array<Partial<Scope>>;
  projectCommercials?: Array<
    ProjectCommercial & { dealQuote: Partial<HubspotDealQuote>; owner: Partial<User> }
  >;
}
