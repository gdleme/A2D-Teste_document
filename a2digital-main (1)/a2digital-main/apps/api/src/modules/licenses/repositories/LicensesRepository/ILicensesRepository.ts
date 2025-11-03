import type { ICreateLicenseDTO } from '../../dtos/ICreateLicense.dto';
import type { IFindAllLicensesDTO } from '../../dtos/IFindAllLicenses.dto';
import type { IUpdateLicenseDTO } from '../../dtos/IUpdateLicense.dto';
import type { License } from '../../entities/License.entity';

export const ILicensesRepositoryToken = Symbol('ILicensesRepository');

export interface ILicensesRepository {
  create(createLicenseDTO: ICreateLicenseDTO): Promise<void>;

  findById(licenseId: string): Promise<License | null>;

  findByTitle(title: string): Promise<License | null>;

  findAll(findAllLicensesDTO: IFindAllLicensesDTO): Promise<{ licenses: License[]; count: number }>;

  update(updateLicenseDTO: IUpdateLicenseDTO): Promise<void>;

  delete(licenseId: number): Promise<void>;
}
