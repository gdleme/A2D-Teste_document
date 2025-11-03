export interface IUpdateReportDTO {
  id: number;
  editedBy: number;
  status?: string;
  message?: string;
  emails?: string[];
  filters?: Record<string, any>;
  scheduling?: Record<string, any>;
}
