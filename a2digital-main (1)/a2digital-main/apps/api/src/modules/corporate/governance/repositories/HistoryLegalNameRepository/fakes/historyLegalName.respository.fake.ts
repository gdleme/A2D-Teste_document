import { randomInt, randomUUID } from 'crypto';
import {
  type CnpjStatus,
  CnpjStatuses,
  type HistoryCnpjStatus,
  type HistoryLegalName
} from 'database';
import type { ICreateHistoryLegalNameDTO } from '../../../dtos/CreateHistories';
import type {
  ListHistoryCnpjStatus,
  ListHistoryLegalName,
  ListHistoryLegalNameResponse
} from '../../../dtos/ListHistoryLegalName.dto';
import type { IUpdateCnpjStatusDTO, IUpdateLegalNameDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryLegalNamesRepository } from '../historyLegalName.repository.interface';

export class FakeHistoryLegalNameRepository implements IHistoryLegalNamesRepository {
  private historyLegalNames: HistoryLegalName[] = [];
  private historyCnpjStatuses: HistoryCnpjStatus[] = [];
  private cnpjStatuses: CnpjStatus[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryLegalNameResponse> {
    return {
      legalNames: this.historyLegalNames.filter(
        (legalName) => legalName.governanceId === filters.governanceId
      ) as ListHistoryLegalName[],
      cnpjStatuses: this.historyCnpjStatuses
        .filter((cnpjStatus) => cnpjStatus.governanceId === filters.governanceId)
        .map((historyCnpjStatus) => ({
          ...historyCnpjStatus,
          cnpjStatus: this.cnpjStatuses.find(
            (cnpjStatus) => cnpjStatus.id === historyCnpjStatus.cnpjStatusId
          )
        })) as ListHistoryCnpjStatus[]
    };
  }

  public async findLegalNameById(id: string): Promise<HistoryLegalName | null> {
    return this.historyLegalNames.find((legalName) => legalName.idNav === id) || null;
  }

  public async findCnpjStatusById(id: string): Promise<HistoryCnpjStatus> {
    return this.historyCnpjStatuses.find((cnpjStatus) => cnpjStatus.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyLegalNameIndex = this.historyLegalNames.findIndex(
      (legalName) => legalName.id === id
    );

    this.historyLegalNames[historyLegalNameIndex] = {
      ...this.historyLegalNames[historyLegalNameIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryLegalNameDTO): Promise<{
    historyLegalName: HistoryLegalName;
    historyCnpjStatus: HistoryCnpjStatus & { cnpjStatus: CnpjStatus };
  }> {
    const historyLegalName: HistoryLegalName = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      legalName: data.legalName,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyLegalNames.push(historyLegalName);

    const cnpjStatus: CnpjStatus = {
      id: randomInt(20),
      idNav: randomUUID(),
      title: data.cnpjStatus,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.cnpjStatuses.push(cnpjStatus);

    const historyCnpjStatus: HistoryCnpjStatus = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      cnpjStatusId: cnpjStatus.id,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyCnpjStatuses.push(historyCnpjStatus);

    return {
      historyLegalName,
      historyCnpjStatus: {
        ...historyCnpjStatus,
        cnpjStatus
      }
    };
  }

  public async updateLegalName(data: IUpdateLegalNameDTO): Promise<void> {
    const historyLegalNameIndex = this.historyLegalNames.findIndex(
      (legalName) => legalName.id === data.id
    );

    this.historyLegalNames[historyLegalNameIndex] = {
      ...this.historyLegalNames[historyLegalNameIndex],
      ...data
    };
  }

  public async updateCnpjStatus(data: IUpdateCnpjStatusDTO): Promise<void> {
    const historyCnpjStatusIndex = this.historyCnpjStatuses.findIndex(
      (cnpjStatus) => cnpjStatus.id === data.id
    );
    let cnpjStatus = this.cnpjStatuses.find((status) => status.id === data.cnpjStatusId);

    if (!cnpjStatus) {
      cnpjStatus = {
        id: data.cnpjStatusId,
        idNav: randomUUID(),
        title: CnpjStatuses.NULL,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.cnpjStatuses.push(cnpjStatus);
    }

    this.historyCnpjStatuses[historyCnpjStatusIndex] = {
      ...this.historyCnpjStatuses[historyCnpjStatusIndex],
      operatedAt: data.operatedAt,
      version: data.version,
      editedBy: data.editedBy,
      cnpjStatusId: cnpjStatus.id,
      editedAt: new Date(),
      updatedAt: new Date()
    };
  }
}
