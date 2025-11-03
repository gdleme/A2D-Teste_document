import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import type { LogEvents } from 'database';
import { PrismaService } from './PrismaService';

@Injectable()
export class LogService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async createLog(logData: {
    userId?: number;
    userName?: string;
    companyId?: number;
    companyName?: string;
    event?: LogEvents;
    projectId?: number;
    projectName?: string;
  }): Promise<{ idNav: string } & typeof logData> {
    return this.prisma.log.create({
      data: {
        idNav: randomUUID(),
        ...logData
      }
    });
  }
}
