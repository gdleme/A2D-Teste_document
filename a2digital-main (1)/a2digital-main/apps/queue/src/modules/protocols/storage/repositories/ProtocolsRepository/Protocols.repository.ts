import { Inject, Injectable } from '@nestjs/common';
import type { Protocol } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IProtocolsRepository } from './IProtocols.repository';

@Injectable()
export class ProtocolsRepository implements IProtocolsRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async findByCode(code: string): Promise<Protocol> {
    const protocol = await this.prisma.protocol.findUnique({ where: { code } });

    if (protocol) return protocol;

    return this.prisma.protocol.create({ data: { code } });
  }
}
