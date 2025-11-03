import { Inject, Injectable } from '@nestjs/common';

import type { ICreateUserProjectDTO } from 'src/modules/projects/dtos';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { IUpdateUserProjectDTO } from 'src/modules/users/dto/IUpdateUserProject.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUserProjectsRepository } from '../IUserProjects.repository';

@Injectable()
export class UserProjectsRepository implements IUserProjectsRepository {
  constructor(
    @Inject(PrismaService)
    private prismaService: PrismaService
  ) {}

  async create(data: ICreateUserProjectDTO[]): Promise<void> {
    await this.prismaService.userProject.createMany({
      skipDuplicates: true,
      data: data.map((item) => ({ ...item, canGenerateReports: item.role !== 'VISITOR' }))
    });
  }

  public async findByProjectIdAndUserId(
    projectId: number,
    userId: number
  ): Promise<UserProject | null> {
    return this.prismaService.userProject.findFirst({ where: { projectId, userId } });
  }

  async findByIdNav(idNav: string): Promise<UserProject | null> {
    return this.prismaService.userProject.findUnique({
      where: {
        idNav
      }
    });
  }

  async findByUserId(userId: number, include?: Record<string, unknown>): Promise<UserProject[]> {
    return this.prismaService.userProject.findMany({ where: { userId }, include });
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.userProject.delete({ where: { id } });
  }

  public async deleteByProjectIdAndUserId(projectId: number, userId: number): Promise<void> {
    await this.prismaService.userProject.deleteMany({ where: { projectId, userId } });
  }

  public async findByProjectId(id: number): Promise<UserProject[]> {
    return this.prismaService.userProject.findMany({
      where: { projectId: id },
      include: { user: true }
    });
  }

  public async update(params: IUpdateUserProjectDTO): Promise<void> {
    const userProject = await this.prismaService.userProject.findFirst({
      where: { projectId: params.projectId, userId: params.userId }
    });

    if (!userProject) return;

    await this.prismaService.userProject.update({ where: { id: userProject.id }, data: params });
  }
}
