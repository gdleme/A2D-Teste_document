import { Injectable } from '@nestjs/common';
import { isEqual } from 'date-fns';
import type { ListHistoryNireAndCompanyType } from '../../dtos/ListHistoryNireAndCompanyType.dto';

@Injectable()
export class HistoryNireAndCompanyTypeFormatter {
  public handleList({ historyCompanyType, historyNire }: ListHistoryNireAndCompanyType): any[] {
    const historyNireFiltered = historyNire.filter(
      (nire) => !!historyCompanyType.find(({ createdAt }) => isEqual(createdAt, nire.createdAt))
    );

    return historyNireFiltered.map((nire) => {
      const historyCompanyTypeFound = historyCompanyType.find(({ createdAt }) =>
        isEqual(createdAt, nire.createdAt)
      );

      return {
        id: nire.idNav,
        nire: nire.nire,
        history_company_type_id: historyCompanyTypeFound?.idNav,
        company_type: historyCompanyTypeFound?.companyType.title,
        document: nire.document,
        created_by_user: {
          id: nire.createdByUser.idNav,
          name: nire.createdByUser.name
        },
        edited_by_user: nire.editedByUser && {
          id: nire.editedByUser.idNav,
          name: nire.editedByUser.name
        },
        edited_at: nire.editedAt,
        operated_at: nire.operatedAt,
        updated_at: nire.updatedAt,
        created_at: nire.createdAt
      };
    });
  }
}
