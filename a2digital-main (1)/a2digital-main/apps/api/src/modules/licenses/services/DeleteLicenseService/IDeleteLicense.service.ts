export const IDeleteLicenseServiceToken = Symbol('IDeleteLicenseService');

export interface IDeleteLicenseService {
  execute(id: string): Promise<void>;
}
