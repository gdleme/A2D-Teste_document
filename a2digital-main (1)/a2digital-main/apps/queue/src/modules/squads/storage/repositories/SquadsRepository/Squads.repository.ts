import { Inject, Injectable } from '@nestjs/common';
import type { Squad } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateSquadDTO } from '../../dtos/ICreateSquad.dto';
import type { ISquadsRepository } from './ISquads.repository';

@Injectable()
export class SquadsRepository implements ISquadsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async findByNameAndLeader(params: ICreateSquadDTO): Promise<Squad> {
    const data = { name: params.name, leader: params.leader };

    const squad = await this.prisma.squad.findFirst({ where: data });

    if (squad) return squad;

    return this.prisma.squad.create({ data });
  }
}
