export interface CreateHistoryNireDTO {
  nire: string;
  operatedAt: Date;
  createdBy: number;
  governanceId: number;
  documentId: number | null;
}
