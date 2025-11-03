import { randomInt, randomUUID } from 'crypto';
import type { HistoryObjectPurpose } from 'database';
import type { ICreateHistoryPurposeDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryPurpose } from '../../../dtos/ListHistoryPurpose.dto';
import type { IUpdateHistoryPurposeDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryPurposesRepository } from '../historyPurpose.repository.interface';

export class FakeHistoryPurposeRepository implements IHistoryPurposesRepository {
  private historyPurposes: HistoryObjectPurpose[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    HistoryObjectPurpose;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryPurpose[]> {
    return this.historyPurposes.filter(
      (purpose) => purpose.governanceId === filters.governanceId
    ) as ListHistoryPurpose[];
  }

  public async findById(id: string): Promise<HistoryObjectPurpose> {
    return this.historyPurposes.find((purpose) => purpose.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyPurposeIndex = this.historyPurposes.findIndex((purpose) => purpose.id === id);

    this.historyPurposes[historyPurposeIndex] = {
      ...this.historyPurposes[historyPurposeIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryPurposeDTO): Promise<HistoryObjectPurpose> {
    const historyPurpose: HistoryObjectPurpose = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      objectPurpose: data.objectPurpose,
      objectPurposeAt: data.objectPurposeAt,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyPurposes.push(historyPurpose);

    return historyPurpose;
  }

  public async update(data: IUpdateHistoryPurposeDTO): Promise<void> {
    const historyPurposeIndex = this.historyPurposes.findIndex((purpose) => purpose.id === data.id);

    this.historyPurposes[historyPurposeIndex] = {
      ...this.historyPurposes[historyPurposeIndex],
      objectPurpose: data.objectPurpose,
      operatedAt: data.operatedAt,
      version: data.version,
      editedBy: data.editedBy
    };
  }
}
