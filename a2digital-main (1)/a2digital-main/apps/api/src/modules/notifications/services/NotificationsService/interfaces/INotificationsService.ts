import type { Notification } from 'database';
import type {
  CreateNotificationDTO,
  newServiceNotificationsData
} from 'src/modules/notifications/storage/dto';
export interface INotificationsService {
  findByDestination: (destination: string) => Promise<Notification[]>;
  createNotification: (data: CreateNotificationDTO) => Promise<Notification>;
  testEvent: () => void;
  parseTestNotification: (data: { hello: string }) => void;
  parseTaskStatusChanged: (data: { taskId: string; oldStatus: string; newStatus: string }) => void;
  parseNewService: (data: newServiceNotificationsData) => void;
  parseCompanyPriceTableExpired: (data: {
    companyName: string;
    companyExternalId: string;
    expiredAt: Date;
  }) => void;
  parsePendencyTaskCreation: (data: { taskPendencyId: number }) => void;
  parseUploadDocumentsA2: (data: { projectId: string; operationalTicket: string }) => void;
  parseUploadDocumentsCustomer: (data: {
    responsibleEmail: string;
    operationalTicket: string;
  }) => void;
  parseUserCreation: (data: { email: string }) => void;
  parseProjectSharedByUser: (data: {
    email: string;
    message: string;
    projectId: string;
    projectName: string;
  }) => void;

  parseCompaniesProjectsSharedByUser: (data: {
    name: string;
    email: string;
    message: string;
    companies: { idNav: string; name: string }[];
  }) => void;
}
