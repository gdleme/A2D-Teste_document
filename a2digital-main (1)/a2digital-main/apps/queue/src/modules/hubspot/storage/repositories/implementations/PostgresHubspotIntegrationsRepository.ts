import { Inject, Injectable } from '@nestjs/common';
import type { HubspotIntegration } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IHubspotIntegrationsRepository } from '../interfaces/IHubspotIntegrationsRepository';

@Injectable()
export class PostgresHubspotIntegrationsRepository implements IHubspotIntegrationsRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async findPendingIntegrations(): Promise<HubspotIntegration[]> {
    return await this.prismaService.hubspotIntegration.findMany({
      where: {
        eventType: 'DEAL_CLOSED_WON',
        status: 'PENDING'
      }
    });
  }

  public async updateIntegrationStatus(
    id: number,
    status: string,
    errorMessage?: string
  ): Promise<HubspotIntegration> {
    const data: any = {
      status,
      updatedAt: new Date()
    };

    if (status === 'PROCESSING') {
      // Não definimos processedAt aqui, apenas quando for COMPLETED
    } else if (status === 'COMPLETED') {
      data.processedAt = new Date();
    } else if (status === 'FAILED' && errorMessage) {
      data.errorMessage = errorMessage;
    }

    return await this.prismaService.hubspotIntegration.update({
      where: { id },
      data
    });
  }

  public async createDealOwner(data: {
    ownerName: string;
    externalId: string;
    ownerEmail: string;
  }) {
    const dealOwner = await this.prismaService.hubspotDealOwner.findFirst({
      where: {
        ownerEmail: data.ownerEmail,
        externalId: data.externalId
      }
    });

    if (dealOwner) return;

    await this.prismaService.hubspotDealOwner.create({ data });
  }

  public async createDeal(data: {
    externalId: string;
    approvedAt: Date;
    totalValue: number;
    documentUrl: string;
  }) {
    await this.prismaService.hubspotDealQuote.create({ data });
  }
}
