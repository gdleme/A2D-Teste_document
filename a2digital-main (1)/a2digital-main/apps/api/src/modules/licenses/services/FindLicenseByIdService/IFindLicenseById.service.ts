import type { License } from '../../entities/License.entity';

export const IFindLicenseByIdServiceToken = Symbol('IFindLicenseByIdService');

export interface IFindLicenseByIdService {
  execute(id: string): Promise<License>;
}
