import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUserProjectsRepository } from '../interfaces/IUserProjectsRepository';

@Injectable()
export class PostgresUserProjectsRepository implements IUserProjectsRepository {
  constructor(@Inject(PrismaService) private readonly prismaService: PrismaService) {}

  public async create(params: IUserProjectsRepository.CreateParams): Promise<void> {
    const userProject = await this.prismaService.userProject.findFirst({
      where: { userId: params.userId, projectId: params.projectId }
    });

    if (userProject) return;

    await this.prismaService.userProject.create({
      data: {
        role: params.role,
        userId: params.userId,
        projectId: params.projectId
      }
    });
  }
}
