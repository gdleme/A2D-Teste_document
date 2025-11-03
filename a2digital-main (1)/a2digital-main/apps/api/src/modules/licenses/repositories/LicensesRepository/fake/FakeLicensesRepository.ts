import { randomUUID } from 'crypto';

import type { ICreateLicenseDTO } from 'src/modules/licenses/dtos/ICreateLicense.dto';
import type { IFindAllLicensesDTO } from 'src/modules/licenses/dtos/IFindAllLicenses.dto';
import type { IUpdateLicenseDTO } from 'src/modules/licenses/dtos/IUpdateLicense.dto';
import type { License } from 'src/modules/licenses/entities/License.entity';
import type { ILicensesRepository } from '../ILicensesRepository';

export class FakeLicensesRepository implements ILicensesRepository {
  private licenses: License[] = [];

  public async create(createLicenseDTO: ICreateLicenseDTO): Promise<void> {
    const license: License = {
      id: this.licenses.length + 1,
      idNav: randomUUID(),
      title: createLicenseDTO.title,
      phase: createLicenseDTO.phase,
      institutionId: createLicenseDTO.institutionId,
      daysBeforeNotification: createLicenseDTO.daysBeforeNotification,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.licenses.push(license);
  }

  public async findById(licenseId: string): Promise<License | null> {
    return this.licenses.find((license) => license.idNav === licenseId) || null;
  }

  public async findByTitle(title: string): Promise<License | null> {
    return (
      this.licenses.find((license) =>
        license.title.toLocaleLowerCase().includes(title.toLocaleLowerCase())
      ) || null
    );
  }

  public async findAll(
    findAllLicensesDTO: IFindAllLicensesDTO
  ): Promise<{ licenses: License[]; count: number }> {
    const { page = 1, per = 10, title } = findAllLicensesDTO;

    const filteredLicenses = this.licenses.filter((license) =>
      title ? license.title.toLocaleLowerCase().includes(title.toLocaleLowerCase()) : true
    );

    const skip = (page - 1) * per;

    const licenses = filteredLicenses.slice(skip, skip + per);

    return { licenses, count: this.licenses.length };
  }

  public async update(updateLicenseDTO: IUpdateLicenseDTO): Promise<void> {
    const licenseIndex = this.licenses.findIndex(
      (license) => license.idNav === updateLicenseDTO.id
    );

    if (licenseIndex < 0) return;

    this.licenses[licenseIndex] = {
      ...this.licenses[licenseIndex],
      title: updateLicenseDTO.title,
      phase: updateLicenseDTO.phase,
      daysBeforeNotification: updateLicenseDTO.daysBeforeNotification
    };
  }

  public async delete(licenseId: number): Promise<void> {
    const licenseIndex = this.licenses.findIndex((license) => license.id === licenseId);

    if (licenseIndex >= 0) {
      this.licenses.splice(licenseIndex, 1);
    }
  }
}
