import type { Governance, UserTypes } from 'database';

import type { CreateBranchGovernanceDTO } from '../../dtos/CreateBranchGovernanceDTO';
import type { CreateGovernanceDTO } from '../../dtos/CreateGovernance.dto';
import type { FindByIdWithChildGovernancesDTO } from '../../dtos/FindByIdWithChildGovernancesDTO';
import type {
  FindGovernanceResponse,
  IFindByIdWithChildGovernancesResponse
} from '../../dtos/FindGovernance.dto';
import type { IFindGovernanceWithHistories } from '../../dtos/FindGovernanceWithHistories.dto';
import type { IFindGovernanceWithNotificationRecipients } from '../../dtos/FindGovernanceWithNotificationRecipients';
import type { IListAllGovernanceWithHistoryStateRegistrationDTO } from '../../dtos/ListAllGovernanceWithHistoryStateRegistration.dto';
import type {
  ListAllGovernanceWithHistoryStateRegistration,
  ListFilters,
  ListGovernanceResponse
} from '../../dtos/ListFilters.dto';
import type { UpdateBranchGovernanceDTO } from '../../dtos/UpdateBranchGovernanceDTO';
import type { UpdateGovernanceDTO } from '../../dtos/UpdateGovernanceDTO';

export interface IGovernancesRepository {
  list(filters: ListFilters): Promise<ListGovernanceResponse[]>;

  findById(
    id: string | number,
    includes?: Record<string, unknown>
  ): Promise<FindGovernanceResponse | null>;

  listGovernanceCnpj(data: { userType: UserTypes; companyId: number }): Promise<
    { idNav: string; cnpj: string }[]
  >;

  findByCNPJ(cnpj: string): Promise<Governance | null>;

  findByOwnerId(ownerId: number): Promise<Governance[] | null>;

  delete(id: string): Promise<void>;

  create(data: CreateGovernanceDTO): Promise<Governance>;

  createBranch(createBranchGovernanceDTO: CreateBranchGovernanceDTO): Promise<Governance>;

  findByIdWithHistory(id: string): Promise<IFindGovernanceWithHistories>;

  listAll(): Promise<ListGovernanceResponse[]>;

  listAllWithHistoryStateRegistration(
    listAllGovernanceWithHistoryStateRegistrationDTO: IListAllGovernanceWithHistoryStateRegistrationDTO
  ): Promise<ListAllGovernanceWithHistoryStateRegistration[]>;

  update(updateGovernanceDTO: UpdateGovernanceDTO): Promise<Governance>;

  updateBranch(updateBranchGovernanceDTO: UpdateBranchGovernanceDTO): Promise<Governance>;

  findByIdWithChildGovernances(
    findByIdWithChildGovernancesDTO: FindByIdWithChildGovernancesDTO
  ): Promise<IFindByIdWithChildGovernancesResponse | null>;

  findByIdWithNotificationRecipients(
    governanceId: string
  ): Promise<IFindGovernanceWithNotificationRecipients | null>;

  updateIsStateRegistration(
    id: number,
    isActiveStateRegistration: boolean,
    isActiveStateRegistrationAt?: Date
  ): Promise<Governance>;
}
