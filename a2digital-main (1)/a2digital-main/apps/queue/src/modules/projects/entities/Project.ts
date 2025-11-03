import type {
  HubspotDealQuote,
  PaymentMethod,
  ProjectCommercial,
  Scope,
  Squad,
  User,
  UserProject
} from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Task } from 'src/modules/tasks/entities/Task';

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
  squad?: Partial<Squad> | null;
  paymentMethod?: Partial<PaymentMethod> | null;
  scopes?: Array<Partial<Scope & { tasks: Array<Partial<Task>> }>>;
  projectCommercials?: Array<
    Partial<ProjectCommercial & { dealQuote: Partial<HubspotDealQuote>; owner: Partial<User> }>
  >;
  createdAt: Date;
  updatedAt: Date;
}
