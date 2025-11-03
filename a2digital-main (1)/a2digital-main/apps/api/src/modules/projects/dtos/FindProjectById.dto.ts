import type {
  Company,
  CompanyDepartment,
  CompanyDepartmentProject,
  Document,
  HubspotDealQuote,
  Project,
  ProjectCommercial,
  Protocol,
  Scope,
  Task,
  TaskDocument,
  TaskPendency,
  User,
  UserProject
} from 'database';

export type IFindProjectByIdResponse = Project & {
  company?: Partial<Company>;
  scopes?: Array<Partial<FindProjectByIdScope>>;
  projectCommercials?: Array<
    Partial<
      ProjectCommercial & {
        owner?: Partial<User>;
        dealQuote?: Partial<HubspotDealQuote>;
      }
    >
  >;
  userProjects?: Array<Partial<UserProject & { user: Partial<User> }>>;
};

export type FindProjectByIdScope = Scope & {
  tasks: FindProjectByIdTask[];
};

export type FindProjectByIdTask = Task & {
  institution?: { title: string };
  assignedUser?: { name: string; email: string };
  taskDocuments?: FindProjectByIdTaskDocument[];
  taskPendencies: Array<Partial<TaskPendency & { protocol?: Partial<Protocol> }>>;
};

export type FindProjectByIdTaskDocument = TaskDocument & {
  document: Partial<Document>;
};

export type FindProjectByIdUser = UserProject & {
  user: User;
};

export type FindProjectByIdDepartment = CompanyDepartmentProject & {
  companyDepartment: CompanyDepartment;
};
