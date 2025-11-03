import { Inject, Injectable } from '@nestjs/common';
import { type Prisma, Roles, type Squad, UserTypes } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IFindAllSquadsByFiltersDTO } from '../dtos/IFindAllSquadsByFilters.dto';
import type { ISquadsRepository } from './ISquads.repository';

@Injectable()
export class SquadsRepository implements ISquadsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async findAllByFilters(params: IFindAllSquadsByFiltersDTO): Promise<Squad[]> {
    const { page = 1, per = 15, squadIds } = params;

    const where: Prisma.SquadWhereInput = {};

    if (squadIds.length) {
      where.idNav = { in: squadIds };
    } else if (params?.user.type === UserTypes.CUSTOMER) {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { idNav: params.user.idNav },
        select: { id: true, role: true, companyId: true }
      });

      if (user.role === Roles.ADMIN) {
        where.projects = {
          some: {
            OR: [{ companyId: user.companyId }, { userProjects: { some: { userId: user.id } } }]
          }
        };
      } else {
        where.projects = { some: { userProjects: { some: { userId: user.id } } } };
      }
    }

    return this.prisma.squad.findMany({ where: where, take: per, skip: (page - 1) * per });
  }
}
