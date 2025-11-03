import { randomUUID } from 'crypto';
import { ProjectStatus, TaskStatuses } from 'database';
import type { Task } from '../../entities/Task';

export class TaskBuilder {
  private taskData: Task;

  constructor(id: number) {
    const now = new Date();
    this.taskData = {
      id: id,
      idNav: randomUUID(),
      title: 'any_title',
      assignedTo: 1,
      description: 'any_description',
      externalId: 'external_id',
      institutionId: 1,
      operationalTicket: randomUUID(),
      parentTaskId: 1,
      protocol: 'any_protocol',
      protocoled: now,
      scopeId: 1,
      status: TaskStatuses.OPEN,
      estimatedAt: null,
      stepFlow: ProjectStatus.OPENING,
      serviceTitle: 'any_service_title',
      serviceCity: 'any_service_city',
      serviceUF: 'any_service_uf',
      createdAt: now,
      updatedAt: now
    };
  }

  public setTitle(title: string) {
    this.taskData.title = title;
    return this;
  }

  public setAssignedTo(assignedTo: number) {
    this.taskData.assignedTo = assignedTo;
    return this;
  }

  public setDescription(description: string) {
    this.taskData.description = description;
    return this;
  }

  public setExternalId(externalId: string) {
    this.taskData.externalId = externalId;
    return this;
  }

  public seInstitutionId(institutionId: number) {
    this.taskData.institutionId = institutionId;
    return this;
  }

  public setOperationalTicket(operationalTicket: string) {
    this.taskData.operationalTicket = operationalTicket;
    return this;
  }

  public setParentTaskId(parentTaskId: number) {
    this.taskData.parentTaskId = parentTaskId;
    return this;
  }

  public setProtocol(protocol: string) {
    this.taskData.protocol = protocol;
    return this;
  }

  public setProtocoled(protocoled: Date) {
    this.taskData.protocoled = protocoled;
    return this;
  }

  public setScopeId(scopeId: number) {
    this.taskData.scopeId = scopeId;
    return this;
  }

  public setStatus(status: TaskStatuses) {
    this.taskData.status = status;
    return this;
  }

  public setEstimatedAt(estimatedAt: Date) {
    this.taskData.estimatedAt = estimatedAt;
    return this;
  }

  public setStepFlow(stepFlow: ProjectStatus) {
    this.taskData.stepFlow = stepFlow;
    return this;
  }

  build() {
    return this.taskData;
  }
}
