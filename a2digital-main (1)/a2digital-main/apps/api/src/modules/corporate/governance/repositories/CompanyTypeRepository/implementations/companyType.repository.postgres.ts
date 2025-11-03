import { Inject, Injectable } from '@nestjs/common';

import type { ICompanyTypeRepository } from '../interfaces/companyType.repository.interface';

import type { CompanyType } from 'database';

import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class PostgresCompanyTypeRepository implements ICompanyTypeRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async findByOrCreate(title: string): Promise<CompanyType> {
    const companyType = await this.prismaService.companyType.findFirst({
      where: {
        title
      }
    });

    if (companyType) {
      return companyType;
    }

    return this.prismaService.companyType.create({
      data: {
        title
      }
    });
  }
}
