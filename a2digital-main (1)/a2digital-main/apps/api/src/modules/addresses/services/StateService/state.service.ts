import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { State } from '../../entities/State.entity';
import type { IStatesRepository } from '../../repositories/StatesRepository/IStates.repository';

@Injectable()
export class StateService {
  constructor(
    @Inject('IStatesRepository')
    private readonly statesRepository: IStatesRepository
  ) {}

  public async findByStateId(stateId: string): Promise<State> {
    const state = await this.statesRepository.findByIdNav(stateId);

    if (!state) {
      throw new NotFoundException(`State with id = ${stateId} not found`);
    }

    return state;
  }

  public async listAll(): Promise<State[]> {
    return this.statesRepository.list();
  }
}
