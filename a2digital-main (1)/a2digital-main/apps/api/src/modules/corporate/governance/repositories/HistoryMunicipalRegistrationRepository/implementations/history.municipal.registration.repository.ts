import { Inject, Injectable } from '@nestjs/common';
import type { HistoryMunicipalRegistration } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { ICreateHistoryMunicipalRegistrationDTO } from '../../../dtos/CreateHistoryMunicipalRegistration.dto';
import type { IListByGovernanceIdHistoryMunicipalRegistrationDTO } from '../../../dtos/ListByGovernanceIdHistoryMunicipalRegistration.dto';
import type { IListHistoryMunicipalRegistrationResponse } from '../../../dtos/ListHistoryMunicipalRegistrationResponse';
import type { IHistoryMunicipalRegistrationsRepository } from '../interfaces/history.municipal.registration.repository.interface';

@Injectable()
export class HistoryMunicipalRegistrationsRepository
  implements IHistoryMunicipalRegistrationsRepository
{
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async create(
    createHistoryMunicipalRegistrationDTO: ICreateHistoryMunicipalRegistrationDTO
  ): Promise<HistoryMunicipalRegistration> {
    return this.prisma.historyMunicipalRegistration.create({
      data: {
        status: createHistoryMunicipalRegistrationDTO.status,
        contact: createHistoryMunicipalRegistrationDTO.contact,
        version: createHistoryMunicipalRegistrationDTO.version,
        editedBy: createHistoryMunicipalRegistrationDTO.editedBy,
        editedAt: createHistoryMunicipalRegistrationDTO.editedAt,
        createdBy: createHistoryMunicipalRegistrationDTO.createdBy,
        documentId: createHistoryMunicipalRegistrationDTO.documentId,
        counterData: createHistoryMunicipalRegistrationDTO.counterData,
        governanceId: createHistoryMunicipalRegistrationDTO.governanceId,
        updatedAt: createHistoryMunicipalRegistrationDTO.updatedAt ?? new Date(),
        createdAt: createHistoryMunicipalRegistrationDTO.createdAt ?? new Date(),
        municipalRegistration: createHistoryMunicipalRegistrationDTO.municipalRegistration
      }
    });
  }

  public async listByGovernanceId(
    filters: IListByGovernanceIdHistoryMunicipalRegistrationDTO
  ): Promise<IListHistoryMunicipalRegistrationResponse[]> {
    const { sortBy = 'createdAt', orderBy = 'desc' } = filters;

    return this.prisma.historyMunicipalRegistration.findMany({
      orderBy: { [sortBy]: orderBy },
      include: { document: true, createdByUser: true, editedByUser: true },
      where: { governanceId: filters.governanceId, municipalRegistration: filters.search }
    });
  }
}
