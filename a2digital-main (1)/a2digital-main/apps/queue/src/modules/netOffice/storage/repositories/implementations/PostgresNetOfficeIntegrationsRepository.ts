import { Inject, Injectable } from '@nestjs/common';
import { type NetOfficeIntegration, NetOfficeIntegrationStatus } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { UpdateNetOfficeIntegrationStatusDTO } from '../../dtos/UpdateNetOfficeIntegrationStatus.dto';
import type { INetOfficeIntegrationsRepository } from '../interfaces/INetOfficeIntegrationsRepository';

@Injectable()
export class PostgresNetOfficeIntegrationsRepository implements INetOfficeIntegrationsRepository {
  constructor(@Inject(PrismaService) private readonly prismaService: PrismaService) {}

  public async findPendingIntegrations(): Promise<NetOfficeIntegration[]> {
    return await this.prismaService.netOfficeIntegration.findMany({
      where: {
        status: { in: [NetOfficeIntegrationStatus.PENDING, NetOfficeIntegrationStatus.FAILED] }
      },
      orderBy: { id: 'asc' }
    });
  }

  public async updateIntegrationStatus(params: UpdateNetOfficeIntegrationStatusDTO): Promise<void> {
    const { id, status, errorMessage = '' } = params;
    const data: any = { status, updatedAt: new Date() };

    if (status === 'PROCESSING') {
    } else if (status === 'COMPLETED') {
      data.processedAt = new Date();
    } else if (status === 'FAILED' && errorMessage) {
      data.errorMessage = errorMessage;
    }

    await this.prismaService.netOfficeIntegration.update({ where: { id }, data });
  }

  public async findById(id: number): Promise<NetOfficeIntegration | null> {
    return this.prismaService.netOfficeIntegration.findUnique({ where: { id } });
  }

  public async findByEventId(eventId: string): Promise<NetOfficeIntegration | null> {
    return this.prismaService.netOfficeIntegration.findFirst({ where: { eventId } });
  }
}
