import { Inject, Injectable } from '@nestjs/common';
import type { HubspotDealQuote } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IHubSpotDealQuotesRepository } from '../interfaces/IHubspotDealQuotesRepository';

@Injectable()
export class HubSpotDealQuotesRepository implements IHubSpotDealQuotesRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async findAllByExternalId(externalId: string): Promise<HubspotDealQuote | null> {
    return this.prisma.hubspotDealQuote.findFirst({ where: { externalId } });
  }

  public async update(params: { id: number; documentUrl: string }): Promise<void> {
    await this.prisma.hubspotDealQuote.update({
      where: { id: params.id },
      data: { documentUrl: params.documentUrl }
    });
  }
}
