/* eslint-disable camelcase */

import type { ListHistoryLicense } from '../../dtos/ListHistoryLicense.dto';

export class HistoryLicenseFormatter {
  public handleList(historyLicenses: ListHistoryLicense[]) {
    return historyLicenses.map((historyLicense) => ({
      id: historyLicense.idNav,
      title: historyLicense.license.title,
      expired_at: historyLicense.expiredAt,
      updated_at: historyLicense.updatedAt,
      operated_at: historyLicense.operatedAt,
      created_at: historyLicense.createdAt,
      edited_at: historyLicense.editedAt,
      status: historyLicense.status,
      institution: {
        id: historyLicense.license.institution?.idNav,
        title: historyLicense.license.institution?.title
      },
      days_before_notification: historyLicense.license.daysBeforeNotification,
      documents: historyLicense.documents.map((historyGovernanceLicenseDocument) => ({
        id: historyGovernanceLicenseDocument.document.idNav,
        title: historyGovernanceLicenseDocument.document.url
      })),
      created_by_user: {
        id: historyLicense.createdByUser.idNav,
        name: historyLicense.createdByUser.name
      },
      edited_by_user: historyLicense.editedByUser && {
        id: historyLicense.editedByUser.idNav,
        name: historyLicense.editedByUser.name
      }
    }));
  }

  public handleExtract(historyLicenses: ListHistoryLicense[]) {
    const expiredLicenses = historyLicenses.map(({ expiredAt, license, idNav }) => ({
      id: idNav,
      date: expiredAt,
      license: license.title,
      operation: 'Vencimento'
    }));

    const validLicenses = historyLicenses.map(({ operatedAt, license, idNav }) => ({
      id: idNav,
      date: operatedAt,
      license: license.title,
      operation: 'Emissão'
    }));

    const sortedLicenses = [...expiredLicenses, ...validLicenses].sort(
      (itemA, itemB) => new Date(itemA.date).getTime() - new Date(itemB.date).getTime()
    );

    return sortedLicenses;
  }

  public handleListByCompanyId(historyLicenses: ListHistoryLicense[]) {
    return historyLicenses.map((historyLicense) => ({
      id: historyLicense.idNav,
      title: historyLicense?.license?.title,
      operated_at: historyLicense.operatedAt,
      expired_at: historyLicense.expiredAt,
      institution: historyLicense?.license.institution?.title,
      days_before_notification: historyLicense?.license?.daysBeforeNotification,
      governance: {
        id: historyLicense.governance.idNav,
        title: historyLicense.governance.legalName,
        cnpj: historyLicense.governance.cnpj,
        state: {
          id: historyLicense.governance.city.state.idNav,
          name: historyLicense.governance.city.state.name
        },
        city: {
          id: historyLicense.governance.city.idNav,
          name: historyLicense.governance.city.name
        },
        governanceParent: historyLicense.governance.governanceParent
          ? {
              id: historyLicense.governance.governanceParent.idNav,
              title: historyLicense.governance.governanceParent.legalName,
              cnpj: historyLicense.governance.governanceParent.cnpj
            }
          : null
      },
      documents: historyLicense.documents.map((historyGovernanceLicenseDocument) => ({
        id: historyGovernanceLicenseDocument.document.idNav,
        title: historyGovernanceLicenseDocument.document.url
      })),
      status: historyLicense.status,
      created_at: historyLicense.createdAt,
      updated_at: historyLicense.updatedAt
    }));
  }
}
