export const ICreateHistoryStateRegistrationServiceToken = Symbol(
  'ICreateHistoryStateRegistrationService'
);

export interface ICreateHistoryStateRegistrationService {
  execute(
    params: ICreateHistoryStateRegistrationService.Params
  ): Promise<ICreateHistoryStateRegistrationService.Result>;
}

export namespace ICreateHistoryStateRegistrationService {
  export type Params = {
    userId: string;
    governanceId: string;
  };

  export type Result = Promise<void>;
}
