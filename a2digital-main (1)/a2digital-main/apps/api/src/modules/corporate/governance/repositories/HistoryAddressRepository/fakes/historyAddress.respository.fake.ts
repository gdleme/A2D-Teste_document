import { randomInt, randomUUID } from 'crypto';
import type { HistoryAddress } from 'database';
import type { ICreateHistoryAddressDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryAddress } from '../../../dtos/ListHistoryAddress.dto';
import type { IUpdateHistoryAddressDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryAddressesRepository } from '../historyAddress.repository.interface';

export class FakeHistoryAddressRepository implements IHistoryAddressesRepository {
  private historyAddresses: HistoryAddress[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    sortCreatedAt: ESortTypes;
    sortOperatedAt: ESortTypes;
  }): Promise<ListHistoryAddress[]> {
    return this.historyAddresses.filter(
      (address) => address.governanceId === filters.governanceId
    ) as ListHistoryAddress[];
  }

  public async findById(id: string): Promise<HistoryAddress> {
    return this.historyAddresses.find((address) => address.idNav === id) || null;
  }

  public async updateDocument(id: number, documentId: number): Promise<void> {
    const historyAddressIndex = this.historyAddresses.findIndex((address) => address.id === id);

    this.historyAddresses[historyAddressIndex] = {
      ...this.historyAddresses[historyAddressIndex],
      documentId
    };
  }

  public async create(data: ICreateHistoryAddressDTO): Promise<HistoryAddress> {
    const historyAddress: HistoryAddress = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      address: data.address,
      zipcode: data.zipcode,
      complement: data.complement,
      version: 1,
      cityId: data.cityId,
      documentId: null,
      editedAt: null,
      editedBy: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyAddresses.push(historyAddress);

    return historyAddress;
  }

  public async update(data: IUpdateHistoryAddressDTO): Promise<void> {
    const historyAddressIndex = this.historyAddresses.findIndex(
      (address) => address.id === data.id
    );

    this.historyAddresses[historyAddressIndex] = {
      ...this.historyAddresses[historyAddressIndex],
      address: data.address,
      cityId: data.cityId,
      complement: data.complement,
      editedAt: new Date(),
      editedBy: data.editedBy,
      operatedAt: data.operatedAt,
      version: data.version,
      updatedAt: new Date(),
      zipcode: data.zipCode
    };
  }
}
