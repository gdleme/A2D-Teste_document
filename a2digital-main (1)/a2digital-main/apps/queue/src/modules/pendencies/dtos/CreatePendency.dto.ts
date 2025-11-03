export interface CreatePendencyDTO {
  title?: string;
  taskId: number;
  issueAt?: Date;
  status?: string;
  protocolId?: number;
  externalBuild87Id?: string;
  externalBuild184Id?: string;
}
