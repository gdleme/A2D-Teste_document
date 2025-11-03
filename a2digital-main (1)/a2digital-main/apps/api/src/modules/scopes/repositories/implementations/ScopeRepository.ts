import { Inject, Injectable } from '@nestjs/common';
import { type Prisma, Roles, UserTypes } from 'database';
import type { ICreateScopeDTO, IUpdateScopeDTO } from 'src/modules/scopes/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IFindAllScopesByFiltersDTO } from '../../dtos/IFindAllScopesByFilters.dto';
import type { IScopeRepository } from '../IScopeRepository';

@Injectable()
export class ScopeRepository implements IScopeRepository {
  constructor(
    @Inject(PrismaService)
    private repository: PrismaService
  ) {}

  public async create(data: ICreateScopeDTO): Promise<Scope> {
    return this.repository.scope.create({
      data,
      include: { project: true }
    });
  }

  public async findByExternalId(externalId: string): Promise<Scope | null> {
    return this.repository.scope.findFirst({
      where: { externalId },
      include: { project: true }
    });
  }

  public async findById(scopeId: number): Promise<Scope | null> {
    return this.repository.scope.findUnique({
      where: { id: scopeId }
    });
  }

  public async findByProjectId(projectId: number): Promise<Scope[]> {
    return this.repository.scope.findMany({ where: { projectId } });
  }

  public async update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope> {
    return this.repository.scope.update({ where: { idNav: scopeId }, data });
  }

  public async findAllBySearch(title: string): Promise<Scope[]> {
    return this.repository.scope.findMany({
      where: { title: { contains: title, mode: 'insensitive' } },
      include: { project: true }
    });
  }

  public async findAllByFilters(params: IFindAllScopesByFiltersDTO): Promise<Scope[]> {
    const where: Prisma.ScopeWhereInput = {};
    const { page = 1, per = 15, scopeIds = [] } = params;

    if (scopeIds.length > 0) {
      where.idNav = { in: scopeIds };
    } else if (params?.user?.type === UserTypes.CUSTOMER) {
      const user = await this.repository.user.findUniqueOrThrow({
        where: { idNav: params.user.idNav },
        select: { id: true, role: true, companyId: true }
      });

      if (user.role === Roles.ADMIN) {
        where.project = {
          OR: [{ companyId: user.companyId }, { userProjects: { some: { userId: user.id } } }]
        };
      } else {
        where.project = { userProjects: { some: { userId: user.id } } };
      }
    }

    return this.repository.scope.findMany({
      where: where,
      take: per,
      skip: (page - 1) * per,
      orderBy: { title: 'asc' }
    });
  }
}
