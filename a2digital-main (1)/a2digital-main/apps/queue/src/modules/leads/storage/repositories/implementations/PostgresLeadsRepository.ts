import { Inject, Injectable } from '@nestjs/common';
import { type Lead, Processings } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ILeadsRepository } from '../interfaces/ILeadsRepository';

@Injectable()
export class PostgresLeadsRepository implements ILeadsRepository {
  @Inject(PrismaService)
  private readonly prismaService: PrismaService;

  public async findPendingLeads(): Promise<Lead[]> {
    return await this.prismaService.lead.findMany({
      where: {
        status: Processings.PENDING,
        proposalRequested: true
      },
      orderBy: {
        createdAt: 'asc'
      }
    });
  }

  public async updateLead(data: Partial<Lead>): Promise<Lead> {
    const updatedAt = new Date();
    data.updatedAt = updatedAt;
    return await this.prismaService.lead.update({
      where: {
        id: data.id
      },
      data
    });
  }

  public async findLead(leadId: number): Promise<Lead> {
    const lead = await this.prismaService.lead.findUnique({
      where: {
        id: leadId
      }
    });
    return lead;
  }
}
