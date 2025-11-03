import { randomUUID } from 'crypto';
import type { Scope } from '../../entities/Scope';

export class ScopeBuilder {
  private scopeData: Scope;

  constructor(id: number) {
    const now = new Date();

    this.scopeData = {
      id: id,
      idNav: randomUUID(),
      title: 'any_title',
      externalId: 'external_id',
      projectId: 1,
      createdAt: now,
      updatedAt: now
    };
  }

  public setTitle(title: string) {
    this.scopeData.title = title;
    return this;
  }

  public setExternalId(externalId: string) {
    this.scopeData.externalId = externalId;
    return this;
  }

  public setProjectId(projectId: number) {
    this.scopeData.projectId = projectId;
    return this;
  }

  build() {
    return this.scopeData;
  }
}
