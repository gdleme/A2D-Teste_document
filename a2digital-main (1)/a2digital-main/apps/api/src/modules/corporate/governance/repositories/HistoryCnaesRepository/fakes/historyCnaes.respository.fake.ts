import { randomInt, randomUUID } from 'crypto';
import type { Cnae, HistoryGovernanceCnae } from 'database';
import type { ICreateHistoryCnaeDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryCnaes } from '../../../dtos/ListHistoryCnaes.dto';
import type { IUpdateHistoryCnaeDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryCnaesRepository } from '../historyCnaes.repository.interface';

export class FakeHistoryCnaeRepository implements IHistoryCnaesRepository {
  private historyGovernanceCnaes: HistoryGovernanceCnae[] = [];
  private cnaes: Cnae[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryCnaes[]> {
    return this.historyGovernanceCnaes
      .filter((cnae) => cnae.governanceId === filters.governanceId)
      .map((historyCnae) => ({
        ...historyCnae,
        cnae: this.cnaes.find((cnae) => cnae.id === historyCnae.cnaeId)
      })) as ListHistoryCnaes[];
  }

  public async findById(id: string): Promise<HistoryGovernanceCnae> {
    return this.historyGovernanceCnaes.find((cnae) => cnae.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyCnaeIndex = this.historyGovernanceCnaes.findIndex((cnae) => cnae.id === id);

    this.historyGovernanceCnaes[historyCnaeIndex] = {
      ...this.historyGovernanceCnaes[historyCnaeIndex],
      documentId
    };
  }

  public async create(
    data: ICreateHistoryCnaeDTO
  ): Promise<HistoryGovernanceCnae & { cnae: Cnae }> {
    const cnae: Cnae = {
      id: randomInt(20),
      idNav: randomUUID(),
      code: data.code,
      title: data.title,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.cnaes.push(cnae);

    const historyCnae: HistoryGovernanceCnae = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      cnaeId: cnae.id,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyGovernanceCnaes.push(historyCnae);

    return {
      ...historyCnae,
      cnae
    };
  }

  public async update(data: IUpdateHistoryCnaeDTO): Promise<void> {
    const historyCnaeIndex = this.historyGovernanceCnaes.findIndex((cnae) => cnae.id === data.id);
    const cnaeIndex = this.cnaes.findIndex(
      (cnae) => cnae.id === this.historyGovernanceCnaes[historyCnaeIndex].cnaeId
    );

    this.historyGovernanceCnaes[historyCnaeIndex] = {
      ...this.historyGovernanceCnaes[historyCnaeIndex],
      operatedAt: data.operatedAt,
      editedAt: new Date(),
      editedBy: data.editedBy,
      version: data.version,
      updatedAt: new Date()
    };

    this.cnaes[cnaeIndex] = {
      ...this.cnaes[cnaeIndex],
      code: data.code,
      title: data.title,
      updatedAt: new Date()
    };
  }
}
