/* eslint-disable camelcase */

import { Injectable } from '@nestjs/common';

import type { ListHistoryManagement } from '../../dtos/ListHistoryManagement.dto';
import { EGovernanceAdministratorProfileTranslate } from '../../enums/GovernanceAdministratorProfile.enum';

@Injectable()
export class HistoryManagementFormatter {
  public handleList(historyManagements: ListHistoryManagement[]): any[] {
    return historyManagements.map((historyManagement) => ({
      id: historyManagement.idNav,
      name: historyManagement.name,
      cnpj: historyManagement.cnpj,
      status: historyManagement.leaveDate ? 'Inativo' : 'Ativo',
      profile: EGovernanceAdministratorProfileTranslate[historyManagement.profile],
      term_end_date: historyManagement.termEndDate,
      term_start_date: historyManagement.termStartDate,
      document: historyManagement.document,
      leave_date: historyManagement.leaveDate,
      updated_at: historyManagement.updatedAt,
      operated_at: historyManagement.operatedAt,
      created_at: historyManagement.createdAt,
      edited_at: historyManagement.editedAt,
      created_by_user: {
        id: historyManagement.createdByUser.idNav,
        name: historyManagement.createdByUser.name
      },
      edited_by_user: historyManagement.editedByUser && {
        id: historyManagement.editedByUser.idNav,
        name: historyManagement.editedByUser.name
      }
    }));
  }

  public handleExtract(historyManagement: ListHistoryManagement[]): any[] {
    const formerAdmins = historyManagement
      .filter(({ leaveDate }) => leaveDate)
      .map(({ idNav, leaveDate, profile, name, cnpj }) => ({
        id: idNav,
        date: leaveDate,
        profile: EGovernanceAdministratorProfileTranslate[profile],
        operation: 'Saída',
        name,
        cnpj
      }));

    const entryAdmins = historyManagement.map(({ idNav, createdAt, profile, name, cnpj }) => ({
      id: idNav,
      date: createdAt,
      profile: EGovernanceAdministratorProfileTranslate[profile],
      operation: 'Entrada',
      name,
      cnpj
    }));

    const sortedAdmins = [...entryAdmins, ...formerAdmins].sort(
      (itemA, itemB) => new Date(itemA.date).getTime() - new Date(itemB.date).getTime()
    );

    return sortedAdmins;
  }
}
