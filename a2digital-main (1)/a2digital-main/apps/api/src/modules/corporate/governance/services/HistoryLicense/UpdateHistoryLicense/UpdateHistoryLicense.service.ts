import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import {
  type ILicensesRepository,
  ILicensesRepositoryToken
} from 'src/modules/licenses/repositories/LicensesRepository/ILicensesRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { StorageService } from 'storage';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IUpdateHistoryLicenseService } from './IUpdateHistoryLicense.service';

@Injectable()
export class UpdateHistoryLicenseService implements IUpdateHistoryLicenseService {
  private readonly containerName = 'governance-';

  constructor(
    @Inject('IHistoryLicensesRepository')
    private historyLicensesRepository: IHistoryLicensesRepository,

    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository,

    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,

    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,

    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository,

    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async execute(
    params: IUpdateHistoryLicenseService.Params
  ): Promise<IUpdateHistoryLicenseService.Result> {
    const documentIds = [];

    const { id, documents, expiredAt, licenseId, operatedAt, userId, governanceId } = params;

    const historyLicense = await this.historyLicensesRepository.findById(id);

    if (!historyLicense) {
      throw new NotFoundException(`History License with id = ${id} not found`);
    }

    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    const governance = await this.governancesRepository.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    const license = await this.licensesRepository.findById(licenseId);

    if (!license) {
      throw new NotFoundException(`License with id = ${licenseId} not found`);
    }

    for await (const item of documents) {
      const { fileName } = await this.storageService.uploadFile(
        item,
        this.containerName + governance.cnpj
      );

      const document = await this.documentsRepository.create({ url: fileName });

      if (document) {
        documentIds.push(document.id);
      }
    }

    await this.historyLicensesRepository.update({
      editedBy: user.id,
      id: historyLicense.id,
      licenseId: license.id,
      documentIds: documentIds,
      expiredAt: new Date(expiredAt),
      operatedAt: new Date(operatedAt),
      version: historyLicense.version + 1
    });
  }
}
