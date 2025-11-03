import { randomInt, randomUUID } from 'crypto';
import type { HistoryShareCapital } from 'database';
import type { ICreateHistoryShareCapitalDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryShareCapital } from '../../../dtos/ListHistoryShareCapital.dto';
import type { IUpdateHistoryShareCapitalDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryShareCapitalsRepository } from '../historyShareCapital.repository.interface';

export class FakeHistoryShareCapitalRepository implements IHistoryShareCapitalsRepository {
  private historyShareCapitals: HistoryShareCapital[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryShareCapital[]> {
    return this.historyShareCapitals.filter(
      (purpose) => purpose.governanceId === filters.governanceId
    ) as ListHistoryShareCapital[];
  }

  public async findById(id: string): Promise<HistoryShareCapital> {
    return this.historyShareCapitals.find((purpose) => purpose.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyShareCapitalIndex = this.historyShareCapitals.findIndex(
      (purpose) => purpose.id === id
    );

    this.historyShareCapitals[historyShareCapitalIndex] = {
      ...this.historyShareCapitals[historyShareCapitalIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryShareCapitalDTO): Promise<HistoryShareCapital> {
    const historyShareCapital: HistoryShareCapital = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      amount: data.value,
      holdedStock: data.holdedStock,
      shareCapitalType: data.type,
      stock: data.stock,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyShareCapitals.push(historyShareCapital);

    return historyShareCapital;
  }

  public async update(data: IUpdateHistoryShareCapitalDTO): Promise<void> {
    const historyShareCapitalIndex = this.historyShareCapitals.findIndex(
      (purpose) => purpose.id === data.id
    );

    this.historyShareCapitals[historyShareCapitalIndex] = {
      ...this.historyShareCapitals[historyShareCapitalIndex],
      ...data
    };
  }
}
