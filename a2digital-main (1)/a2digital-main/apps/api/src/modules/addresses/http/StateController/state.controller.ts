import { Controller, Get, Inject, Param } from '@nestjs/common';
import { StateFormatter } from '../../helpers';
import { StateService } from '../../services';

@Controller('/states')
export class StateController {
  constructor(
    @Inject(StateService)
    private readonly stateService: StateService,
    @Inject(StateFormatter)
    private readonly stateFormatter: StateFormatter
  ) {}

  @Get()
  async listAll() {
    const states = await this.stateService.listAll();

    return this.stateFormatter.handleStates(states);
  }

  @Get(':id/cities')
  async findByStateId(@Param('id') stateId: string) {
    const state = await this.stateService.findByStateId(stateId);

    return this.stateFormatter.handleListCitiesNames(state);
  }
}
