import { Inject, Injectable } from '@nestjs/common';
import type { ICreateStateDTO } from 'src/modules/addresses/dtos';
import type { State } from 'src/modules/addresses/entities/State.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IStatesRepository } from '../IStates.repository';

@Injectable()
export class StatesRepository implements IStatesRepository {
  constructor(
    @Inject(PrismaService)
    private readonly repository: PrismaService
  ) {}

  public async create(data: ICreateStateDTO): Promise<State> {
    return this.repository.state.create({ data });
  }

  public async findById(id: number): Promise<State | null> {
    return this.repository.state.findUnique({ where: { id } }) || null;
  }
}
