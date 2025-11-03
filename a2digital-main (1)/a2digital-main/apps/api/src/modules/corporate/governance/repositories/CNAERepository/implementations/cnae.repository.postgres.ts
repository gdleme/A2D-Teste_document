import { Inject, Injectable } from '@nestjs/common';

import type { ICNAERepository } from '../interfaces/cnae.repository.interface';

import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { Cnae } from 'database';

@Injectable()
export class PostgresCNAERepository implements ICNAERepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async findByOrCreate({
    code,
    title
  }: {
    code: string;
    title: string;
  }): Promise<Cnae> {
    const cnae = await this.prismaService.cnae.findFirst({
      where: {
        code,
        title
      }
    });

    if (cnae) {
      return cnae;
    }

    return this.prismaService.cnae.create({
      data: {
        code,
        title
      }
    });
  }
}
