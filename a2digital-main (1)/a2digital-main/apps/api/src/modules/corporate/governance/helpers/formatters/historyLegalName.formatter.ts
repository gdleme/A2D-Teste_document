/* eslint-disable camelcase */
import type { ListHistoryLegalNameResponse } from '../../dtos/ListHistoryLegalName.dto';
import { ECnpjStatusesTranslate } from '../../enums/CnpjStatuses.enum';

export class HistoryLegalNameFormatter {
  public handleList(historyLegalNames: ListHistoryLegalNameResponse): any[] {
    return historyLegalNames.legalNames.map((legalName, index) => ({
      id: legalName.idNav,
      history_cnpj_status_id: historyLegalNames.cnpjStatuses[index].idNav,
      cnpj_status_id: historyLegalNames.cnpjStatuses[index].cnpjStatus.idNav,
      legal_name: legalName.legalName,
      status:
        ECnpjStatusesTranslate[historyLegalNames.cnpjStatuses[index].cnpjStatus.title] ?? null,
      document: legalName.document,
      updated_at: legalName.updatedAt,
      operated_at: legalName.operatedAt,
      created_at: legalName.createdAt,
      edited_at: legalName.editedAt,
      created_by_user: {
        id: legalName.createdByUser.idNav,
        name: legalName.createdByUser.name
      },
      edited_by_user: legalName.editedByUser
        ? {
            id: legalName.editedByUser.idNav,
            name: legalName.editedByUser.name
          }
        : null
    }));
  }
}
