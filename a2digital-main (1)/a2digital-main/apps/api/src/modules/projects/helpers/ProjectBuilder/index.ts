import { randomUUID } from 'node:crypto';
import type { Project } from 'database';
import { EProjectStatus } from '../../enums/ProjectStatus.enum';

export class ProjectBuilder {
  private projectData: Project;

  constructor(id: number) {
    const now = new Date();

    this.projectData = {
      id: id,
      idNav: randomUUID(),
      externalId: null,
      title: null,
      comercialTicketNumber: '0',
      estimatedAt: null,
      companyId: null,
      pending: true,
      paymentMethodId: 1,
      status: EProjectStatus.OPENING,
      squadId: id,
      createdAt: now,
      updatedAt: now
    };
  }

  setTitle(title: string) {
    this.projectData.title = title;
    return this;
  }

  setEstimatedAt(estimatedAt: Date) {
    this.projectData.estimatedAt = estimatedAt;
    return this;
  }

  setExternalId(externalId: string) {
    this.projectData.externalId = externalId;
    return this;
  }

  setStatus(status: EProjectStatus) {
    this.projectData.status = status;
    return this;
  }

  setPending(pending: boolean) {
    this.projectData.pending = pending;
    return this;
  }

  setCompanyId(companyId: number) {
    this.projectData.companyId = companyId;
    return this;
  }

  build(): any {
    return this.projectData;
  }
}
