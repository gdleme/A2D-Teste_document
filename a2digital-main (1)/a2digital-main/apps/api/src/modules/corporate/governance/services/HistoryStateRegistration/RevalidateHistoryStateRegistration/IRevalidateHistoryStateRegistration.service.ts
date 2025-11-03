export const IRevalidateHistoryStateRegistrationServiceToken = Symbol(
  'IRevalidateHistoryStateRegistrationService'
);

export interface IRevalidateHistoryStateRegistrationService {
  execute(
    params: IRevalidateHistoryStateRegistrationService.Params
  ): Promise<IRevalidateHistoryStateRegistrationService.Result>;
}

export namespace IRevalidateHistoryStateRegistrationService {
  export type Params = {
    userId: string;
    governanceId: string;
  };

  export type Result = void;
}
