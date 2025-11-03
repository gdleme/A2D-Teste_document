export const IReportsServiceToken = Symbol('IReportsService');

export interface IReportsService {
  create(params: IReportsService.CreateParams): Promise<IReportsService.Result>;

  delete(id: string, userId: string): Promise<void>;
}

export namespace IReportsService {
  export type CreateParams = {
    emails: string[];
    userId: string;
    message: string;
    filters: Record<string, any>;
    scheduling: Record<string, any>;
  };

  export type Result = void;
}
