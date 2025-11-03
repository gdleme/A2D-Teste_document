import { Inject, Injectable } from '@nestjs/common';
import type { Kit } from 'database';
import type { ICreateServiceDTO } from 'src/modules/services/dtos';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IServiceRepository } from '../IService.repository';

@Injectable()
export class ServiceRepository implements IServiceRepository {
  constructor(
    @Inject(PrismaService)
    private prisma: PrismaService
  ) {}

  async createService(data: ICreateServiceDTO): Promise<Kit> {
    return this.prisma.kit.create({
      data
    });
  }

  async findById(id: number): Promise<Kit | null> {
    return this.prisma.kit.findUnique({
      where: {
        id
      }
    });
  }
}
