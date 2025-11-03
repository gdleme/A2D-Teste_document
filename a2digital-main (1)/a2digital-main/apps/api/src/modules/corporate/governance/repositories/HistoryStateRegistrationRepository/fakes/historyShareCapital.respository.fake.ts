import { randomInt, randomUUID } from 'crypto';
import type { HistoryStateRegistration } from 'database';

import type { ICreateHistoryStateRegistrationDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryStateRegistration } from '../../../dtos/ListHistoryStateRegistration.dto';
import type { IUpdateStateRegistrationDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryStateRegistrationsRepository } from '../historyStateRegistration.repository.interface';

export class FakeHistoryStateRegistrationRepository
  implements IHistoryStateRegistrationsRepository
{
  private historyStateRegistrations: HistoryStateRegistration[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryStateRegistration[]> {
    return this.historyStateRegistrations.filter(
      (stateRegistration) => stateRegistration.governanceId === filters.governanceId
    ) as ListHistoryStateRegistration[];
  }

  public async findById(id: string): Promise<HistoryStateRegistration> {
    return (
      this.historyStateRegistrations.find((stateRegistration) => stateRegistration.idNav === id) ||
      null
    );
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyStateRegistrationIndex = this.historyStateRegistrations.findIndex(
      (stateRegistration) => stateRegistration.id === id
    );

    this.historyStateRegistrations[historyStateRegistrationIndex] = {
      ...this.historyStateRegistrations[historyStateRegistrationIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryStateRegistrationDTO): Promise<HistoryStateRegistration> {
    const CURRENT_DATE = new Date();

    const historyStateRegistration: HistoryStateRegistration = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      stateRegistration: data.stateRegistration,
      status: data.status,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      companySize: null,
      mainEconomicActivity: null,
      stateRegistrationType: null,
      registrationStatusAt: null,
      taxRegime: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: CURRENT_DATE,
      updatedAt: CURRENT_DATE
    };

    this.historyStateRegistrations.push(historyStateRegistration);

    return historyStateRegistration;
  }

  public async update(data: IUpdateStateRegistrationDTO): Promise<void> {
    const historyStateRegistrationIndex = this.historyStateRegistrations.findIndex(
      (stateRegistration) => stateRegistration.id === data.id
    );

    this.historyStateRegistrations[historyStateRegistrationIndex] = {
      ...this.historyStateRegistrations[historyStateRegistrationIndex],
      editedBy: data.editedBy,
      editedAt: new Date(),
      stateRegistration: data.stateRegistration,
      status: data.status,
      version: data.version,
      updatedAt: new Date(),
      operatedAt: data.operatedAt
    };
  }

  public async findByGovernanceIdAndStateRegistration(
    governanceId: number,
    stateRegistration: string
  ): Promise<HistoryStateRegistration | null> {
    throw new Error('Method not implemented.');
  }
}
