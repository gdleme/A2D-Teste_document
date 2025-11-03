import { Inject, Injectable } from '@nestjs/common';

import type { ICreateLicenseDTO } from 'src/modules/licenses/dtos/ICreateLicense.dto';
import type { IFindAllLicensesDTO } from 'src/modules/licenses/dtos/IFindAllLicenses.dto';
import type { IUpdateLicenseDTO } from 'src/modules/licenses/dtos/IUpdateLicense.dto';
import type { License } from 'src/modules/licenses/entities/License.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ILicensesRepository } from '../ILicensesRepository';

@Injectable()
export class LicensesRepository implements ILicensesRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async create(createLicenseDTO: ICreateLicenseDTO): Promise<void> {
    await this.repository.license.create({
      data: {
        title: createLicenseDTO.title,
        phase: createLicenseDTO.phase,
        institutionId: createLicenseDTO.institutionId,
        daysBeforeNotification: createLicenseDTO.daysBeforeNotification
      }
    });
  }

  public async findById(licenseId: string): Promise<License | null> {
    return this.repository.license.findUnique({
      where: { idNav: licenseId },
      include: { institution: true }
    });
  }

  public async findByTitle(title: string): Promise<License | null> {
    return this.repository.license.findFirst({ where: { title }, include: { institution: true } });
  }

  public async findAll(
    findAllLicensesDTO: IFindAllLicensesDTO
  ): Promise<{ licenses: License[]; count: number }> {
    const { page, per, title } = findAllLicensesDTO;

    const skip = (page - 1) * per;

    const where: Record<string, unknown> = title
      ? { title: { contains: title, mode: 'insensitive' } }
      : {};

    const licenses = await this.repository.license.findMany({
      where,
      skip,
      take: per,
      orderBy: { createdAt: 'desc' },
      include: { institution: true }
    });

    const count = await this.repository.license.count({ where });

    return { licenses, count };
  }

  public async update(updateLicenseDTO: IUpdateLicenseDTO): Promise<void> {
    await this.repository.license.update({
      where: { idNav: updateLicenseDTO.id },
      data: {
        title: updateLicenseDTO.title,
        phase: updateLicenseDTO.phase,
        institutionId: updateLicenseDTO.institutionId,
        daysBeforeNotification: updateLicenseDTO.daysBeforeNotification
      }
    });
  }

  public async delete(licenseId: number): Promise<void> {
    await this.repository.license.delete({ where: { id: licenseId } });
  }
}
