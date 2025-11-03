import type {
  Billing,
  Document,
  ProjectStatus,
  Protocol,
  TaskDocument,
  TaskPendency,
  TaskStatuses
} from 'database';
import type { Institution } from 'src/modules/institutions/entities/Institution.entity';

export interface Task {
  id: number;
  idNav: string;
  externalId: string;
  scopeId: number;
  parentTaskId: number;
  institutionId: number;
  institution?: Institution;
  title: string;
  description: string;
  status: TaskStatuses;
  assignedTo: number;
  operationalTicket: string;
  protocol: string;
  protocoled: Date | null;
  estimatedAt: Date | null;
  stepFlow: ProjectStatus;
  billing?: Partial<Billing> | null;
  serviceTitle: string | null;
  serviceCity: string | null;
  serviceUF: string | null;
  taskDocuments?: Array<Partial<TaskDocument & { document: Partial<Document> }>>;
  taskPendencies?: Array<Partial<TaskPendency & { protocol: Partial<Protocol> }>>;
  createdAt: Date;
  updatedAt: Date;
}
