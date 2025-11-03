import { Inject, Injectable } from '@nestjs/common';
import { type Prisma, type Protocol, Roles, UserTypes } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IFindAllProtocolsByFiltersDTO } from '../dtos/IFindAllProtocolsByFilters.dto';
import type { IProtocolsRepository } from './IProtocols.repository';

@Injectable()
export class ProtocolsRepository implements IProtocolsRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async findAllByFilters(params: IFindAllProtocolsByFiltersDTO): Promise<Protocol[]> {
    const { page = 1, per = 15, protocolIds = [] } = params;

    const where: Prisma.ProtocolWhereInput = {};

    if (protocolIds.length) {
      where.idNav = { in: protocolIds };
    } else if (params?.user?.type === UserTypes.CUSTOMER) {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { idNav: params.user.idNav },
        select: { id: true, companyId: true, role: true }
      });

      if (user.role === Roles.ADMIN) {
        where.taskPendencies = {
          some: {
            task: {
              scope: {
                project: {
                  OR: [
                    { companyId: user.companyId },
                    { userProjects: { some: { userId: user.id } } }
                  ]
                }
              }
            }
          }
        };
      } else {
        where.taskPendencies = {
          some: { task: { scope: { project: { userProjects: { some: { userId: user.id } } } } } }
        };
      }
    }

    return this.prisma.protocol.findMany({ where, take: per, skip: (page - 1) * per });
  }
}
