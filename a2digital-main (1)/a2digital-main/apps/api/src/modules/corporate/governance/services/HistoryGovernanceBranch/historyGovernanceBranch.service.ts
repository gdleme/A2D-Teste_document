import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { StorageService } from 'storage';

import type { IUpdateHistoryBranch } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryGovernanceBranchesRepository } from '../../repositories/HistoryGovernanceBranchRepository/historyGovernanceBranches.repository.interface';

@Injectable()
export class HistoryGovernanceBranchService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryGovernanceBranchesRepository')
    private historyGovernanceBranchesRepository: IHistoryGovernanceBranchesRepository,
    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject('ICitiesRepository')
    private citiesRepository: ICitiesRepository,
    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,
    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async listByGovernanceId({
    governanceId,
    search,
    createdAt
  }: { governanceId: string; search?: string; createdAt: ESortTypes }) {
    const governance = await this.governancesRepository.findByIdWithChildGovernances({
      governanceId,
      search,
      createdAt
    });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    return governance;
  }

  public async uploadDocument({
    idNav,
    file,
    cnpj
  }: { idNav: string; file: Express.Multer.File; cnpj: string }) {
    const historyBranch = await this.historyGovernanceBranchesRepository.findById(idNav);

    if (!historyBranch) {
      throw new NotFoundException(`History branch with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyGovernanceBranchesRepository.updateDocument(historyBranch.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    cnpj: string;
    nire: string;
    constitutionAt?: Date;
    registrationAt?: Date;
    address: string;
    complement: string;
    cityId: string;
    zipCode: string;
    activities: string;
    governanceId: number;
    createdBy: number;
    document: Express.Multer.File;
  }): Promise<any> {
    const historyBranch = await this.historyGovernanceBranchesRepository.findByCNPJ(data.cnpj);

    if (historyBranch) {
      throw new ConflictException(`History branch with cnpj = ${data.cnpj} already exists`);
    }

    let document = null;
    const createdAt = new Date();

    const city = await this.citiesRepository.findByIdNav(data.cityId);

    if (!city) {
      throw new NotFoundException(`City with id = ${data.cityId} not found`);
    }

    if (data.document) {
      const documentUploaded = await this.storageService.uploadFile(
        data.document,
        this.containerName + data.cnpj
      );

      document = await this.documentsRepository.create({ url: documentUploaded.fileName });
    }

    return this.historyGovernanceBranchesRepository.create({
      createdAt,
      cnpj: data.cnpj,
      nire: data.nire,
      cityId: city.id,
      zipcode: data.zipCode,
      address: data.address,
      documentId: document?.id,
      createdBy: data.createdBy,
      activities: data.activities,
      complement: data.complement,
      governanceId: data.governanceId,
      constitutionAt: data.constitutionAt,
      registrationAt: data.registrationAt
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const cnpj = String(data['cnpj']);
    const nire = String(data['nire']);
    const constitutionAt = new Date(String(data['constitution_at']));
    const registrationAt = new Date(String(data['registration_at']));
    const address = String(data['address']);
    const complement = String(data['complement']);
    const cityId = String(data['city_id']);
    const zipCode = String(data['zip_code']);
    const activities = String(data['activities']);

    const [history, city] = await Promise.all([
      this.historyGovernanceBranchesRepository.findById(id),
      this.citiesRepository.findByIdNav(cityId),
      this.usersRepository.findUserById(String(data.userId))
    ]);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    if (!city) {
      throw new NotFoundException(`City with id = ${cityId} not found`);
    }

    const branchToUpdate: IUpdateHistoryBranch = {
      id: history.id,
      cnpj,
      nire,
      editedBy,
      address,
      cityId: city.id,
      complement,
      zipCode,
      purpose: activities,
      constitutionAt,
      registrationAt,
      version: history.version + 1
    };

    await this.historyGovernanceBranchesRepository.update(branchToUpdate);
  }
}
