import type { IListAddressesDTO } from '../../dtos';
import type { Country } from '../../entities/Country.entity';

export class CountryFormatter {
  public handleListNames(data: Pick<Country, 'idNav' | 'name'>[]): IListAddressesDTO[] {
    return data.map((item) => ({
      id: item.idNav,
      name: item.name
    }));
  }

  public handleListStatesNames(data: Country): IListAddressesDTO[] {
    return data.states.map((item) => ({
      id: item.idNav,
      name: item.name
    }));
  }
}
