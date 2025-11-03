/* eslint-disable camelcase */

import { Injectable } from '@nestjs/common';

import type { ListHistoryAddress } from '../../dtos/ListHistoryAddress.dto';

@Injectable()
export class HistoryAddressFormatter {
  public handleList(historyAddresses: ListHistoryAddress[]): any[] {
    return historyAddresses.map((historyAddress) => ({
      id: historyAddress.idNav,
      street_address: historyAddress.address,
      complement: historyAddress.complement,
      zip_code: historyAddress.zipcode,
      city: {
        id: historyAddress.city.idNav,
        name: historyAddress.city.name
      },
      state: {
        id: historyAddress.city.state.idNav,
        name: historyAddress.city.state.name
      },
      country: {
        id: historyAddress.city.state.country.idNav,
        name: historyAddress.city.state.country.name
      },
      document: historyAddress.document,
      updated_at: historyAddress.updatedAt,
      operated_at: historyAddress.operatedAt,
      created_at: historyAddress.createdAt,
      edited_at: historyAddress.editedAt,
      created_by_user: {
        id: historyAddress.createdByUser.idNav,
        name: historyAddress.createdByUser.name
      },
      edited_by_user: historyAddress.editedByUser && {
        id: historyAddress.editedByUser.idNav,
        name: historyAddress.editedByUser.name
      }
    }));
  }
}
