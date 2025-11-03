import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IProjectCommercialDTO } from '../../dtos/IProjectCommercial.dto';
import type { IProjectCommercialsRepository } from '../IProjectCommercialsRepository';

@Injectable()
export class ProjectCommercialsRepositoryRepository implements IProjectCommercialsRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async create(params: IProjectCommercialDTO): Promise<void> {
    const project = await this.prisma.projectCommercial.findFirst({
      where: {
        projectId: params.projectId,
        ownerId: params.ownerId,
        dealQuoteId: params.dealQuoteId
      }
    });

    if (project) return;

    await this.prisma.projectCommercial.create({
      data: params
    });
  }
}
