export const ICheckGovernanceStateRegistrationServiceToken = Symbol(
  'ICheckGovernanceStateRegistrationService'
);

export interface ICheckGovernanceStateRegistrationService {
  execute(): Promise<ICheckGovernanceStateRegistrationService.Result>;
}

export namespace ICheckGovernanceStateRegistrationService {
  export type Result = object[];
}
