/* eslint-disable camelcase */

import { Injectable } from '@nestjs/common';
import type { ListHistoryPurpose } from '../../dtos/ListHistoryPurpose.dto';

@Injectable()
export class HistoryPurposeFormatter {
  public handleList(historyPurposes: ListHistoryPurpose[]): any[] {
    return historyPurposes.map((historyPurpose) => ({
      id: historyPurpose.idNav,
      object_purpose_at: historyPurpose.objectPurposeAt,
      object_purpose: historyPurpose.objectPurpose,
      document: historyPurpose.document,
      created_by_user: {
        id: historyPurpose.createdByUser.idNav,
        name: historyPurpose.createdByUser.name
      },
      edited_by_user: historyPurpose.editedByUser && {
        id: historyPurpose.editedByUser.idNav,
        name: historyPurpose.editedByUser.name
      },
      updated_at: historyPurpose.updatedAt,
      edited_at: historyPurpose.editedAt,
      operated_at: historyPurpose.operatedAt,
      created_at: historyPurpose.createdAt
    }));
  }
}
