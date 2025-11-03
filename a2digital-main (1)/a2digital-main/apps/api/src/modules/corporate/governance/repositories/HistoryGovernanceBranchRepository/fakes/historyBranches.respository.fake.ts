import { randomInt, randomUUID } from 'crypto';
import type { GovernanceBranch, HistoryGovernanceBranch } from 'database';

import type { ICreateHistoryBranchDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryGovernanceBranch } from '../../../dtos/ListHistoryGovernanceBranch.dto';
import type { IUpdateHistoryBranch } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryGovernanceBranchesRepository } from '../historyGovernanceBranches.repository.interface';

export class FakeHistoryBranchRepository implements IHistoryGovernanceBranchesRepository {
  private historyBranches: HistoryGovernanceBranch[] = [];
  private branches: GovernanceBranch[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    constitutionAt: ESortTypes;
  }): Promise<ListHistoryGovernanceBranch[]> {
    return this.historyBranches.filter(
      (branch) => branch.governanceId === filters.governanceId
    ) as ListHistoryGovernanceBranch[];
  }

  public async findById(id: string): Promise<HistoryGovernanceBranch> {
    return this.historyBranches.find((branch) => branch.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyBranchIndex = this.historyBranches.findIndex((branch) => branch.id === id);

    this.historyBranches[historyBranchIndex] = {
      ...this.historyBranches[historyBranchIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryBranchDTO): Promise<HistoryGovernanceBranch> {
    const branch: GovernanceBranch = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      cityId: data.cityId,
      address: data.address,
      zipcode: data.zipcode,
      cnpj: data.cnpj,
      nire: data.nire,
      purpose: data.activities,
      constitutionAt: data.constitutionAt,
      registrationAt: data.registrationAt,
      dissolutionAt: null,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.branches.push(branch);

    const historyBranch: HistoryGovernanceBranch = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      address: data.address,
      zipcode: data.zipcode,
      complement: data.complement,
      governanceBranchId: branch.id,
      cityId: data.cityId,
      cnpj: data.cnpj,
      nire: data.nire,
      purpose: data.activities,
      constitutionAt: data.constitutionAt,
      registrationAt: data.registrationAt,
      dissolutionAt: null,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyBranches.push(historyBranch);

    return historyBranch;
  }

  public async update(data: IUpdateHistoryBranch): Promise<void> {
    const historyBranchIndex = this.historyBranches.findIndex((address) => address.id === data.id);

    this.historyBranches[historyBranchIndex] = {
      ...this.historyBranches[historyBranchIndex],
      address: data.address,
      cityId: data.cityId,
      cnpj: data.cnpj,
      complement: data.complement,
      constitutionAt: data.constitutionAt,
      registrationAt: data.registrationAt,
      editedAt: new Date(),
      editedBy: data.editedBy,
      nire: data.nire,
      purpose: data.purpose,
      version: data.version,
      zipcode: data.zipCode
    };
  }

  public async findByCNPJ(cnpj: string): Promise<HistoryGovernanceBranch | null> {
    throw new Error('Method not implemented.');
  }
}
