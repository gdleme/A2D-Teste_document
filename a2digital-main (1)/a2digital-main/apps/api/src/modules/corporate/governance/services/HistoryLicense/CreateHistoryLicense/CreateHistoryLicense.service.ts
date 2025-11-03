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
import type { ICreateHistoryLicenseService } from './ICreateHistoryLicense.service';

@Injectable()
export class CreateHistoryLicenseService implements ICreateHistoryLicenseService {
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
    params: ICreateHistoryLicenseService.Params
  ): Promise<ICreateHistoryLicenseService.Result> {
    const { documents, expiredAt, governanceId, licenseId, operatedAt, userId, status } = params;

    const documentIds = [];
    const createdAt = new Date();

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

    await this.historyLicensesRepository.create({
      createdAt,
      status: status,
      createdBy: user.id,
      expiredAt: expiredAt,
      licenseId: license.id,
      operatedAt: operatedAt,
      documentIds: documentIds,
      governanceId: governance.id
    });
  }
}
