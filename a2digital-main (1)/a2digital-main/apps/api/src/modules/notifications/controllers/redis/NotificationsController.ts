import { Controller, Inject } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import type { INotificationsService } from '../../services/NotificationsService/interfaces/INotificationsService';
import type { newServiceNotificationsData } from '../../storage/dto';

@Controller()
export class NotificationsController {
  @Inject('INotificationsService')
  private readonly notificationsService: INotificationsService;

  @EventPattern('test')
  async handleTest(data: { hello: string }) {
    this.notificationsService.parseTestNotification(data);
  }

  @EventPattern('taskStatusChanged')
  async handleTaskStatusChanged(data: { taskId: string; oldStatus: string; newStatus: string }) {
    this.notificationsService.parseTaskStatusChanged(data);
  }

  @EventPattern('newService')
  async handleNewService(data: newServiceNotificationsData) {
    this.notificationsService.parseNewService(data);
  }

  @EventPattern('companyPriceTableExpired')
  async handleCompanyPriceTableExpired(data: {
    companyName: string;
    companyExternalId: string;
    expiredAt: Date;
  }) {
    this.notificationsService.parseCompanyPriceTableExpired(data);
  }

  @EventPattern('taskPendencyCreation')
  async handleTaskPendencyCreation(data: { taskPendencyId: number }) {
    this.notificationsService.parsePendencyTaskCreation(data);
  }

  @EventPattern('uploadDocumentsA2')
  async handleUploadDocumentsA2(data: { projectId: string; operationalTicket: string }) {
    this.notificationsService.parseUploadDocumentsA2(data);
  }

  @EventPattern('uploadDocumentsCustomer')
  async handleUploadDocumentsCustomer(data: {
    responsibleEmail: string;
    operationalTicket: string;
  }) {
    this.notificationsService.parseUploadDocumentsCustomer(data);
  }

  @EventPattern('userCreation')
  async handleUserCreation(data: { email: string }) {
    this.notificationsService.parseUserCreation(data);
  }

  @EventPattern('projectSharedByUser')
  async handleProjectSharedByUser(data: {
    email: string;
    message: string;
    projectId: string;
    projectName: string;
  }) {
    this.notificationsService.parseProjectSharedByUser(data);
  }

  @EventPattern('companiesProjectsSharedByUser')
  async handleCompaniesProjectsSharedByUser(data: {
    name: string;
    email: string;
    message: string;
    companies: { idNav: string; name: string }[];
  }) {
    this.notificationsService.parseCompaniesProjectsSharedByUser(data);
  }
}
