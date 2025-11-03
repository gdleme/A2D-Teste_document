import { randomInt, randomUUID } from 'crypto';
import type { CompanyType, HistoryCompanyType, HistoryNire } from 'database';
import type { ICreateHistoryNireAndCompanyTypeDTO } from '../../../dtos/CreateHistories';
import type { CreateHistoryNireDTO } from '../../../dtos/CreateHistoryNireDTO';
import type {
  ListHistoryCompanyType,
  ListHistoryNire,
  ListHistoryNireAndCompanyType
} from '../../../dtos/ListHistoryNireAndCompanyType.dto';
import type {
  IUpdateHistoryCompanyType,
  IUpdateHistoryNire
} from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryNireAndCompanyTypesRepository } from '../historyNireAndCompanyType.repository.interface';

export class FakeHistoryNireAndCompanyTypeRepository
  implements IHistoryNireAndCompanyTypesRepository
{
  private historyNires: HistoryNire[] = [];
  private historyCompanyTypes: HistoryCompanyType[] = [];
  private companyTypes: CompanyType[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryNireAndCompanyType> {
    return {
      historyNire: this.historyNires.filter(
        (nire) => nire.governanceId === filters.governanceId
      ) as ListHistoryNire[],
      historyCompanyType: this.historyCompanyTypes
        .filter((companyType) => companyType.governanceId === filters.governanceId)
        .map((historyCompanyType) => ({
          ...historyCompanyType,
          companyType: this.companyTypes.find(
            (companyType) => companyType.id === historyCompanyType.companyTypeId
          )
        })) as ListHistoryCompanyType[]
    };
  }

  public async findById(id: string): Promise<HistoryNire | null> {
    return this.historyNires.find((nire) => nire.idNav === id) || null;
  }

  public async findByNire(nire: string): Promise<HistoryNire | null> {
    return this.historyNires.find((historyNire) => historyNire.nire === nire) || null;
  }

  public async findByCompanyTypeId(id: string): Promise<HistoryCompanyType> {
    return this.historyCompanyTypes.find((companyType) => companyType.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyNireIndex = this.historyNires.findIndex((nire) => nire.id === id);

    this.historyNires[historyNireIndex] = { ...this.historyNires[historyNireIndex], documentId };
  }

  public async create(data: ICreateHistoryNireAndCompanyTypeDTO): Promise<{
    historyNire: HistoryNire;
    historyCompanyType: HistoryCompanyType & { companyType: CompanyType };
  }> {
    const historyNire: HistoryNire = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      nire: data.nire,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyNires.push(historyNire);

    const companyType: CompanyType = {
      id: randomInt(20),
      idNav: randomUUID(),
      title: data.companyType,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.companyTypes.push(companyType);

    const historyCompanyType: HistoryCompanyType = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      companyTypeId: companyType.id,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyCompanyTypes.push(historyCompanyType);

    return {
      historyNire,
      historyCompanyType: { ...historyCompanyType, companyType }
    };
  }

  public async updateNire(data: IUpdateHistoryNire): Promise<void> {
    const historyNireIndex = this.historyNires.findIndex((nire) => nire.id === data.id);

    this.historyNires[historyNireIndex] = { ...this.historyNires[historyNireIndex], ...data };
  }

  public async updateCompanyType(data: IUpdateHistoryCompanyType): Promise<void> {
    const historyCompanyTypeIndex = this.historyCompanyTypes.findIndex(
      (companyType) => companyType.id === data.id
    );
    const companyTypeIndex = this.companyTypes.findIndex(
      (companyType) =>
        companyType.id === this.historyCompanyTypes[historyCompanyTypeIndex].companyTypeId
    );

    this.historyCompanyTypes[historyCompanyTypeIndex] = {
      ...this.historyCompanyTypes[historyCompanyTypeIndex],
      operatedAt: data.operatedAt,
      editedAt: new Date(),
      editedBy: data.editedBy,
      version: data.version,
      updatedAt: new Date()
    };

    this.companyTypes[companyTypeIndex] = {
      ...this.companyTypes[companyTypeIndex],
      title: data.companyType,
      updatedAt: new Date()
    };
  }

  public async createNire(_createHistoryNireDTO: CreateHistoryNireDTO): Promise<HistoryNire> {
    throw new Error('Method not implemented.');
  }
}
