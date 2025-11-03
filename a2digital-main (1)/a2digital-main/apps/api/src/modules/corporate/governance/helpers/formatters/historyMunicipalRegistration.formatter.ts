import { Injectable } from '@nestjs/common';

import type { IListHistoryMunicipalRegistrationResponse } from '../../dtos/ListHistoryMunicipalRegistrationResponse';

@Injectable()
export class HistoryMunicipalRegistrationFormatter {
  public handleList(historyMunicipalRegistrations: IListHistoryMunicipalRegistrationResponse[]) {
    return historyMunicipalRegistrations.map((historyMunicipalRegistration) => ({
      id: historyMunicipalRegistration.idNav,
      municipal_registration: historyMunicipalRegistration.municipalRegistration,
      contact: historyMunicipalRegistration.contact,
      counter_data: historyMunicipalRegistration.counterData,
      status: historyMunicipalRegistration.status,
      document: historyMunicipalRegistration.document
        ? {
            id: historyMunicipalRegistration.document.idNav,
            url: historyMunicipalRegistration.document.url
          }
        : null,
      created_by_user: {
        id: historyMunicipalRegistration.createdByUser.idNav,
        name: historyMunicipalRegistration.createdByUser.name
      },
      edited_by_user: historyMunicipalRegistration.editedByUser
        ? {
            id: historyMunicipalRegistration.editedByUser.idNav,
            name: historyMunicipalRegistration.editedByUser.name
          }
        : null,
      created_at: historyMunicipalRegistration.createdAt,
      updated_at: historyMunicipalRegistration.updatedAt
    }));
  }
}
