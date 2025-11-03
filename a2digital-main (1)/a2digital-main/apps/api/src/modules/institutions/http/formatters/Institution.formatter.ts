import { Injectable } from '@nestjs/common';
import type { Institution } from '../../entities/Institution.entity';

@Injectable()
export class InstitutionFormatter {
  public handle(institution: Institution) {
    return {
      id: institution.idNav,
      title: institution.title,
      created_at: institution.createdAt,
      updated_at: institution.updatedAt
    };
  }

  public handleList(institutions: Institution[]) {
    return institutions.map(this.handle);
  }
}
