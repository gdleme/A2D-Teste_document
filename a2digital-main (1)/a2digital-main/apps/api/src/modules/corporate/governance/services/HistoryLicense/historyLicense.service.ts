import { Inject, NotFoundException } from '@nestjs/common';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryLicensesRepository } from '../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';

export class HistoryLicenseService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryLicensesRepository')
    private historyLicensesRepository: IHistoryLicensesRepository,
    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async listByGovernanceId({
    governanceId,
    search,
    createdAt,
    operatedAt
  }: {
    governanceId: string;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }) {
    const governance = await this.governancesRepository.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    return this.historyLicensesRepository.listByGovernanceId({
      governanceId: governance.id,
      search,
      operatedAt,
      createdAt
    });
  }

  public async uploadDocument({
    idNav,
    file,
    cnpj
  }: { idNav: string; file: Express.Multer.File; cnpj: string }) {
    const historyLicense = await this.historyLicensesRepository.findById(idNav);

    if (!historyLicense) {
      throw new NotFoundException(`History license with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyLicensesRepository.updateDocument(historyLicense.id, document.id);

    return {
      id: document.idNav
    };
  }
}
