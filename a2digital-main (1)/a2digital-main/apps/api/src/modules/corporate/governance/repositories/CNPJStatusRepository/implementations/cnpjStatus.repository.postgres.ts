import { Inject, Injectable } from '@nestjs/common';

import type { ICNPJStatusRepository } from '../interfaces/cnpjStatus.repository.interface';

import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { CnpjStatus } from 'database';
import { ECnpjStatuses } from '../../../enums/CnpjStatuses.enum';

@Injectable()
export class PostgresCNPJStatusRepository implements ICNPJStatusRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async findByOrCreate(code: string): Promise<CnpjStatus> {
    const cnpjStatus = await this.prismaService.cnpjStatus.findFirst({
      where: {
        title: ECnpjStatuses[code]
      }
    });

    if (cnpjStatus) {
      return cnpjStatus;
    }

    return this.prismaService.cnpjStatus.create({
      data: {
        title: ECnpjStatuses[code]
      }
    });
  }
}
