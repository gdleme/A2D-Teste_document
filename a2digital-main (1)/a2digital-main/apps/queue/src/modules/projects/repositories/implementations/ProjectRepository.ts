import { Inject, Injectable } from '@nestjs/common';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import type { Project } from 'src/modules/projects/entities/Project';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUpdateProjectDTO } from '../../dtos/IUpdateProject.dto';
import type { IProjectRepository } from '../IProjectRepository';

@Injectable()
export class ProjectRepository implements IProjectRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateProjectDTO): Promise<Project> {
    const project = await this.findByExternalId(data.externalId);

    if (project)
      return this.repository.project.update({
        where: { id: project.id },
        data: { ...data, status: undefined }
      });

    return this.repository.project.create({ data });
  }

  findById(id: number): Promise<Project | null> {
    return this.repository.project.findUnique({
      where: { id }
    });
  }

  public async findByExternalId(externalId: string): Promise<Project | null> {
    return this.repository.project.findFirst({
      where: { externalId },
      include: { company: true }
    });
  }

  public async findAll(): Promise<Project[]> {
    return this.repository.project.findMany();
  }

  public async update(projectId: string, data: IUpdateProjectDTO): Promise<Project> {
    return this.repository.project.update({
      where: {
        idNav: projectId
      },
      data
    });
  }

  public async findAllByComercialTicketNumber(comercialTicketNumber: string): Promise<Project[]> {
    return this.repository.project.findMany({
      where: { comercialTicketNumber },
      orderBy: { createdAt: 'desc' }
    });
  }
}
