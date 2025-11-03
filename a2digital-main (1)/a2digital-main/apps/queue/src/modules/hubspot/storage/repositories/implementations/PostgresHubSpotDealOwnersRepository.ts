import { Inject, Injectable } from '@nestjs/common';
import type { HubspotDealOwner } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IHubSpotDealOwnersRepository } from '../interfaces/IHubSpotDealOwnersRepository';

@Injectable()
export class PostgresHubSpotDealOwnersRepository implements IHubSpotDealOwnersRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async findAllByExternalId(externalId: string): Promise<HubspotDealOwner[]> {
    return this.prisma.hubspotDealOwner.findMany({ where: { externalId } });
  }
}
