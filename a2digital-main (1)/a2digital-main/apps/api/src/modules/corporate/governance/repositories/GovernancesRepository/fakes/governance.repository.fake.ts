import { randomInt, randomUUID } from 'node:crypto';
import { type Governance, UserTypes } from 'database';
import type {
  FindGovernanceResponse,
  IFindByIdWithChildGovernancesResponse
} from 'src/modules/corporate/governance/dtos/FindGovernance.dto';
import type {
  ListAllGovernanceWithHistoryStateRegistration,
  ListFilters,
  ListGovernanceResponse
} from 'src/modules/corporate/governance/dtos/ListFilters.dto';

import type { CreateBranchGovernanceDTO } from '../../../dtos/CreateBranchGovernanceDTO';
import type { CreateGovernanceDTO } from '../../../dtos/CreateGovernance.dto';
import type { FindByIdWithChildGovernancesDTO } from '../../../dtos/FindByIdWithChildGovernancesDTO';
import type { IFindGovernanceWithHistories } from '../../../dtos/FindGovernanceWithHistories.dto';
import type { IFindGovernanceWithNotificationRecipients } from '../../../dtos/FindGovernanceWithNotificationRecipients';
import type { IListAllGovernanceWithHistoryStateRegistrationDTO } from '../../../dtos/ListAllGovernanceWithHistoryStateRegistration.dto';
import type { UpdateBranchGovernanceDTO } from '../../../dtos/UpdateBranchGovernanceDTO';
import type { UpdateGovernanceDTO } from '../../../dtos/UpdateGovernanceDTO';
import type { IGovernancesRepository } from '../governance.repository.interface';

export class FakeGovernancesRepository implements IGovernancesRepository {
  private governances: Governance[] = [];

  public async list(filters: ListFilters): Promise<ListGovernanceResponse[]> {
    let governances = this.governances;

    if (filters.cnpj) {
      governances = governances.filter(({ cnpj }) => cnpj === filters.cnpj);
    }

    // if (filters.userType === UserTypes.CUSTOMER) {
    //   governances = governances.filter(({ ownerId }) => ownerId === filters.companyId);
    // }

    return governances as ListGovernanceResponse[];
  }

  public async findById(id: string): Promise<FindGovernanceResponse | null> {
    return (this.governances.find(({ idNav }) => idNav === id) as FindGovernanceResponse) || null;
  }

  public async listGovernanceCnpj(data: { userType: UserTypes; companyId: number }): Promise<
    { idNav: string; cnpj: string }[]
  > {
    let governances = this.governances;

    if (data.userType === UserTypes.CUSTOMER) {
      governances = governances.filter(({ ownerId }) => ownerId === data.companyId);
    }

    return governances.map(({ idNav, cnpj }) => ({ idNav, cnpj }));
  }

  public async findByCNPJ(cnpj: string): Promise<Governance | null> {
    return this.governances.find((governance) => governance.cnpj === cnpj) || null;
  }

  public async create(data: CreateGovernanceDTO): Promise<Governance> {
    const CURRENT_DATE = new Date();

    const governance: Governance = {
      id: randomInt(20),
      idNav: randomUUID(),
      address: `${data.company.address.streetType} ${data.company.address.street}, ${data.company.address.number} - ${data.company.address.neighborhood}`,
      complement: data.company.address.complement,
      cnpj: data.company.ni,
      constitutionAt: new Date(data.company.incorporationDate),
      legalName: data.company.tradeName,
      registrationAt: new Date(data.company.registrationStatus.date),
      shareCapital: Number(data.company.authorizedCapital),
      zipcode: data.company.address.zipCode,
      ownerId: data.companyId,
      createdBy: data.createdBy,
      updatedBy: data.createdBy,
      cityId: data.cityId,
      governanceParentId: randomInt(20),
      cnpjStatusId: data.cnpjStatusId,
      companyTypeId: data.companyTypeId,
      nire: null,
      purpose: null,
      isActiveStateRegistration: false,
      isActiveStateRegistrationAt: new Date(),
      isActiveMunicipalRegistration: false,
      isActiveMunicipalRegistrationAt: new Date(),
      purposeAt: null,
      stateRegistration: null,
      stocks: null,
      isActive: true,
      holdedStock: null,
      dissolutionAt: null,
      createdAt: CURRENT_DATE,
      updatedAt: CURRENT_DATE
    };

    this.governances.push(governance);

    return governance;
  }

  public async delete(id: string): Promise<void> {
    this.governances = this.governances.filter((governance) => governance.idNav !== id);
  }

  findByIdWithHistory(_id: string): Promise<IFindGovernanceWithHistories> {
    throw new Error('Method not implemented.');
  }

  public async listAll(): Promise<ListGovernanceResponse[]> {
    return this.governances as ListGovernanceResponse[];
  }

  public async update(_updateGovernanceDTO: UpdateGovernanceDTO): Promise<Governance | null> {
    throw new Error('Method not implemented.');
  }

  public async createBranch(
    _createBranchGovernanceDTO: CreateBranchGovernanceDTO
  ): Promise<Governance> {
    throw new Error('Method not implemented.');
  }

  public async findByIdWithChildGovernances(
    _findByIdWithChildGovernancesDTO: FindByIdWithChildGovernancesDTO
  ): Promise<IFindByIdWithChildGovernancesResponse | null> {
    throw new Error('Method not implemented.');
  }

  public async findByIdWithNotificationRecipients(
    _governanceId: string
  ): Promise<IFindGovernanceWithNotificationRecipients | null> {
    throw new Error('Method not implemented.');
  }

  public async updateBranch(
    _updateBranchGovernanceDTO: UpdateBranchGovernanceDTO
  ): Promise<Governance> {
    throw new Error('Method not implemented.');
  }

  public async listAllWithHistoryStateRegistration(
    _listAllGovernanceWithHistoryStateRegistrationDTO: IListAllGovernanceWithHistoryStateRegistrationDTO
  ): Promise<ListAllGovernanceWithHistoryStateRegistration[]> {
    throw new Error('Method not implemented.');
  }

  public async updateIsStateRegistration(
    _id: number,
    _isActiveStateRegistration: boolean,
    _isActiveStateRegistrationAt?: Date
  ): Promise<Governance> {
    throw new Error('Method not implemented.');
  }

  public async findByOwnerId(_ownerId: number): Promise<Governance[] | null> {
    throw new Error('Method not implemented.');
  }
}
