import { randomInt, randomUUID } from 'crypto';
import type { GovernanceAdministrator, HistoryGovernanceAdministrator } from 'database';
import type { ICreateHistoryManagementDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryManagement } from '../../../dtos/ListHistoryManagement.dto';
import type { IUpdateHistoryManagementDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryManagementsRepository } from '../historyManagement.repository.interface';

export class FakeHistoryManagementRepository implements IHistoryManagementsRepository {
  private historyManagement: HistoryGovernanceAdministrator[] = [];
  private administrators: GovernanceAdministrator[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryManagement[]> {
    return this.historyManagement.filter(
      (administrator) => administrator.governanceId === filters.governanceId
    ) as ListHistoryManagement[];
  }

  public async findById(id: string): Promise<HistoryGovernanceAdministrator> {
    return this.historyManagement.find((administrator) => administrator.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyManagementIndex = this.historyManagement.findIndex(
      (administrator) => administrator.id === id
    );

    this.historyManagement[historyManagementIndex] = {
      ...this.historyManagement[historyManagementIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryManagementDTO): Promise<HistoryGovernanceAdministrator> {
    const CURRENT_DATE = new Date();

    const administrator: GovernanceAdministrator = {
      id: randomInt(20),
      idNav: randomUUID(),
      name: data.name,
      cnpj: data.cnpj,
      profile: data.profile,
      governanceId: data.governanceId,
      leaveDate: data.leaveDate,
      operatedAt: data.operatedAt,
      termEndDate: data.termEndDate,
      termStartDate: data.termStartDate,
      createdAt: CURRENT_DATE,
      updatedAt: CURRENT_DATE
    };

    this.administrators.push(administrator);

    const historyManagement: HistoryGovernanceAdministrator = {
      id: randomInt(20),
      idNav: randomUUID(),
      administratorId: administrator.id,
      name: data.name,
      cnpj: data.cnpj,
      profile: data.profile,
      governanceId: data.governanceId,
      leaveDate: data.leaveDate,
      operatedAt: data.operatedAt,
      termEndDate: data.termEndDate,
      termStartDate: data.termStartDate,
      createdBy: data.createdBy,
      documentId: null,
      editedAt: null,
      editedBy: null,
      version: 1,
      createdAt: CURRENT_DATE,
      updatedAt: CURRENT_DATE
    };

    this.historyManagement.push(historyManagement);

    return historyManagement;
  }

  public async update(data: IUpdateHistoryManagementDTO): Promise<void> {
    const historyManagementIndex = this.historyManagement.findIndex(
      (administrator) => administrator.id === data.id
    );

    this.historyManagement[historyManagementIndex] = {
      ...this.historyManagement[historyManagementIndex],
      ...data
    };
  }
}
