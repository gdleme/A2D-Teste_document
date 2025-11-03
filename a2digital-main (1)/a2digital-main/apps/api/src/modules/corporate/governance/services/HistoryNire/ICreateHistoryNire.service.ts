export const ICreateHistoryNireServiceToken = Symbol('ICreateHistoryNireService');

export interface ICreateHistoryNireService {
  execute(params: ICreateHistoryNireService.Params): Promise<ICreateHistoryNireService.Result>;
}

export namespace ICreateHistoryNireService {
  export type Params = {
    nire: string;
    cnpj: string;
    operatedAt: Date;
    createdBy: number;
    governanceId: number;
    document: Express.Multer.File;
  };

  export type Result = void;
}
