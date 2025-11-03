export type ICreateReportDTO = {
  emails: string[];
  status: string;
  message: string;
  createdBy: number;
  filters: Record<string, any>;
  scheduling: Record<string, any>;
};
