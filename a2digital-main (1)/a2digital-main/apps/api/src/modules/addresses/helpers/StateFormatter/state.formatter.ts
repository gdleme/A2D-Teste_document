import type { IListAddressesDTO } from '../../dtos';
import type { State } from '../../entities/State.entity';

export class StateFormatter {
  public handleStates(data: State[]) {
    return data.map((state) => ({
      id: state.idNav,
      name: state.name
    }));
  }

  public handleListCitiesNames(data: State): IListAddressesDTO[] {
    return data.cities.map((item) => ({
      id: item.idNav,
      name: item.name
    }));
  }
}
