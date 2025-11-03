import type { IJsonSheet, ISettings } from 'json-as-xlsx';

export const IReportServiceToken = Symbol('IReportService');

export interface IReportService {
  generateReportToPDF(
    params: IReportService.GenerateReportToPDFParams
  ): Promise<IReportService.GenerateReportToPDFResult>;
  generateReportToXLSX(
    params: IReportService.GenerateReportToXLSXParams
  ): Promise<IReportService.GenerateReportToXLSXResult>;

  generateReportToCSV({ data }: IReportService.GenerateReportToCSVParams): Promise<{
    buffer: Buffer;
  }>;
}

export namespace IReportService {
  export type GenerateReportToPDFParams = {
    data: GeneratePDFParams;
    type: 'VIEW' | 'DASHBOARD';
  };

  export type GenerateReportToPDFResult = {
    buffer: Uint8Array<ArrayBufferLike>;
  };

  export type GenerateReportToXLSXParams = {
    data: IJsonSheet[];
    settings?: ISettings;
  };

  export type GenerateReportToXLSXResult = {
    buffer: Buffer;
  };

  export type GenerateReportToCSVParams = {
    data: Record<string, any>[];
  };

  export type GenerateReportToCSVResult = {
    buffer: Buffer;
  };

  type GeneratePDFParams = {
    createdAt: string;
    totalTasks?: number;
    projectTitle?: string;
    totalProjects?: number;
    totalCompanies?: number;
    graphicTasks: number[];
    commercialTicket?: string;
    graphicTasksPeriod: number[];
    graphicTasksServiceUF: { id: string; value: number }[];
    projectStatus?: { open: number; inProgress: number; completed: number };
    commercialData?: {
      name: string;
      email: string;
      proposal: string;
      approvedAt: string;
      totalValue: string;
      document?: string | null;
    }[];
    operationalData?: {
      title: string;
      tasks: {
        title: string;
        pendencies: {
          status: string;
          protocol: string;
          title: string;
          approvalDate: string;
          document?: string | null;
        }[];
      }[];
    }[];
  };
}
