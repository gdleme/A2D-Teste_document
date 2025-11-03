import type { IFindAllLicensesDTO } from '../../dtos/IFindAllLicenses.dto';
import type { License } from '../../entities/License.entity';

export const IFindAllLicensesServiceToken = Symbol('IFindAllLicensesService');

export interface IFindAllLicensesService {
  execute(findAllLicensesDTO: IFindAllLicensesDTO): Promise<{ licenses: License[]; count: number }>;
}
