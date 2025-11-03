/* eslint-disable camelcase */

import type { ListHistoryCnaes } from '../../dtos/ListHistoryCnaes.dto';

export class HistoryCnaesFormatter {
  public handleList(historyCnaes: ListHistoryCnaes[]): any[] {
    return historyCnaes.map((historyCnae) => ({
      id: historyCnae.idNav,
      cnae: historyCnae.cnae.title,
      code: historyCnae.cnae.code,
      document: historyCnae.document,
      updated_at: historyCnae.updatedAt,
      operated_at: historyCnae.operatedAt,
      created_at: historyCnae.createdAt,
      edited_at: historyCnae.editedAt,
      created_by_user: {
        id: historyCnae.createdByUser.idNav,
        name: historyCnae.createdByUser.name
      },
      edited_by_user: historyCnae.editedByUser && {
        id: historyCnae.editedByUser.idNav,
        name: historyCnae.editedByUser.name
      }
    }));
  }
}
