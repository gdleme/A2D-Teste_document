import { Inject, Injectable } from '@nestjs/common';
import type { ICreateScopeDTO, IUpdateScopeDTO } from 'src/modules/scopes/dtos';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IScopeRepository } from '../IScopeRepository';

@Injectable()
export class ScopeRepository implements IScopeRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async findAllByProject(projectId: number): Promise<Scope[]> {
    return this.repository.scope.findMany({
      where: {
        project: {
          id: projectId
        }
      },
      include: {
        tasks: true
      }
    });
  }

  public async create(data: ICreateScopeDTO): Promise<Scope> {
    return this.repository.scope.create({
      data,
      include: { project: true }
    });
  }

  findAll(): Promise<Pick<Scope, 'idNav' | 'title' | 'externalId' | 'project'>[] | []> {
    return this.repository.scope.findMany({
      select: {
        idNav: true,
        title: true,
        externalId: true,
        project: true
      }
    });
  }

  public async findByExternalId(externalId: string): Promise<Scope | null> {
    return this.repository.scope.findFirst({
      where: { externalId },
      include: { project: true }
    });
  }

  public async update(scopeId: string, data: IUpdateScopeDTO): Promise<Scope> {
    return this.repository.scope.update({
      where: {
        idNav: scopeId
      },
      data
    });
  }

  public async findById(scopeId: number): Promise<Scope | null> {
    return this.repository.scope.findUnique({
      where: {
        id: scopeId
      },
      include: {
        project: true
      }
    });
  }
}
