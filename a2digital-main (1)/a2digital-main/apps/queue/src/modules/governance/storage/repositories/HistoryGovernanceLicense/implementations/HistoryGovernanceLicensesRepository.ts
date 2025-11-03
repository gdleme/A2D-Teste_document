import { Inject, Injectable } from '@nestjs/common';
import { Prisma } from 'database';
import { format } from 'date-fns';
import type { HistoryGovernanceLicense } from 'src/modules/governance/entities/HistoryGovernanceLicense';
import { PrismaService } from 'src/shared/prisma/prisma.service';

import type { IHistoryGovernanceLicensesRepository } from '../interfaces/IHistoryGovernanceLicensesRepository';

interface RawQueryResult {
  id: number;
}

@Injectable()
export class HistoryGovernanceLicensesRepository implements IHistoryGovernanceLicensesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async findHistoryGovernanceLicenses(): Promise<HistoryGovernanceLicense[]> {
    const currentDate = format(new Date(), 'yyyy-MM-dd');

    const results = await this.prisma.$queryRaw<RawQueryResult[]>(Prisma.sql`
      SELECT 
        id::integer
      FROM 
        history_governance_licenses
      WHERE 
        CAST(operated_at AS DATE) <= CAST(${currentDate} AS DATE)
      AND 
        CAST(expired_at AS DATE) > CAST(${currentDate} AS DATE)
    `);

    return this.prisma.historyGovernanceLicense.findMany({
      orderBy: { id: 'asc' },
      where: { id: { in: results.map((item) => item.id) } },
      include: {
        license: true,
        governance: {
          select: {
            id: true,
            legalName: true,
            owner: { select: { name: true } },
            governanceNotificationRecipient: true
          }
        }
      }
    });
  }
}
