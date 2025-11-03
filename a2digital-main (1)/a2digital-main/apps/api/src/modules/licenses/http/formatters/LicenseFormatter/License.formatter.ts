import { Injectable } from '@nestjs/common';
import type { License } from 'src/modules/licenses/entities/License.entity';

@Injectable()
export class LicenseFormatter {
  public handle(license: License) {
    return {
      id: license.idNav,
      title: license.title,
      phase: license.phase,
      days_before_notification: license.daysBeforeNotification,
      institution: { id: license.institution.idNav, title: license.institution.title },
      created_at: license.createdAt,
      updated_at: license.updatedAt
    };
  }

  public handleList(licenses: License[]) {
    return licenses.map(this.handle);
  }
}
