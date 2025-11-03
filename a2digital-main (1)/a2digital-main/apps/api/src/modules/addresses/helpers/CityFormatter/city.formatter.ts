import type { IListAddressesDTO } from '../../dtos';
import type { City } from '../../entities/City.entity';

export class CityFormatter {
  public handleListNames(data: Pick<City, 'idNav' | 'name' | 'state'>[]): IListAddressesDTO[] {
    return data.map((item) => ({
      id: item.idNav,
      name: item.name,
      state: { id: item.state.idNav, name: item.state.name }
    }));
  }
}
