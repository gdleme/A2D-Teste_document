import { Injectable } from '@nestjs/common';
import type { ListHistoryStateRegistration } from '../../dtos/ListHistoryStateRegistration.dto';
import { EStateRegistrationStatusTranslate } from '../../enums/StateRegistration.enum';

@Injectable()
export class HistoryStateRegistrationsFormatter {
  public handleList(historyStateRegistrations: ListHistoryStateRegistration[]): any[] {
    return historyStateRegistrations.map((historyStateRegistration) => ({
      id: historyStateRegistration.idNav,
      state_registration: historyStateRegistration.stateRegistration,
      status: EStateRegistrationStatusTranslate[historyStateRegistration.status],
      company_size: historyStateRegistration.companySize,
      main_economic_activity: historyStateRegistration.mainEconomicActivity,
      registration_status_at: historyStateRegistration.registrationStatusAt,
      state_registration_type: historyStateRegistration.stateRegistrationType,
      tax_regime: historyStateRegistration.taxRegime,
      document: historyStateRegistration.document,
      updated_at: historyStateRegistration.updatedAt,
      operated_at: historyStateRegistration.operatedAt,
      created_at: historyStateRegistration.createdAt,
      edited_at: historyStateRegistration.editedAt,
      created_by_user: {
        id: historyStateRegistration.createdByUser.idNav,
        name: historyStateRegistration.createdByUser.name
      },
      edited_by_user: historyStateRegistration.editedByUser && {
        id: historyStateRegistration.editedByUser.idNav,
        name: historyStateRegistration.editedByUser.name
      }
    }));
  }
}
