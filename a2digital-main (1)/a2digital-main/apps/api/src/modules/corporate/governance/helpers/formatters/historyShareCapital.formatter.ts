/* eslint-disable camelcase */

import { Injectable } from '@nestjs/common';
import { ShareCapitalType } from 'database';
import type { ListHistoryShareCapital } from '../../dtos/ListHistoryShareCapital.dto';

@Injectable()
export class HistoryShareCapitalFormatter {
  public handleList(historyShareCapitals: ListHistoryShareCapital[]): any[] {
    return historyShareCapitals.map((historyShareCapital) => ({
      id: historyShareCapital.idNav,
      share_capital_type: historyShareCapital?.shareCapitalType,
      amount: historyShareCapital?.amount,
      stock: historyShareCapital?.stock,
      holded_stock: historyShareCapital?.holdedStock,
      updated_stock:
        historyShareCapital?.shareCapitalType === ShareCapitalType.POSITIVE
          ? historyShareCapital?.amount + historyShareCapital?.stock
          : historyShareCapital?.stock - historyShareCapital?.amount,
      document: historyShareCapital?.document,
      updated_at: historyShareCapital?.updatedAt,
      operated_at: historyShareCapital?.operatedAt,
      created_at: historyShareCapital?.createdAt,
      edited_at: historyShareCapital?.editedAt,
      created_by_user: {
        id: historyShareCapital.createdByUser.idNav,
        name: historyShareCapital.createdByUser.name
      },
      edited_by_user: historyShareCapital.editedByUser && {
        id: historyShareCapital.editedByUser.idNav,
        name: historyShareCapital.editedByUser.name
      }
    }));
  }
}
