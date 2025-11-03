import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { StateRegistrationStatus } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';

import type { IUpdateStateRegistrationDTO } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryStateRegistrationsRepository } from '../../repositories/HistoryStateRegistrationRepository/historyStateRegistration.repository.interface';

@Injectable()
export class HistoryStateRegistrationService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryStateRegistrationsRepository')
    private historyStateRegistrationsRepository: IHistoryStateRegistrationsRepository,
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

    return this.historyStateRegistrationsRepository.listByGovernanceId({
      governanceId: governance.id,
      search,
      createdAt,
      operatedAt
    });
  }

  public async uploadDocument({
    idNav,
    file,
    cnpj
  }: { idNav: string; file: Express.Multer.File; cnpj: string }) {
    const historyStateRegistration = await this.historyStateRegistrationsRepository.findById(idNav);

    if (!historyStateRegistration) {
      throw new NotFoundException(`History state registration with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyStateRegistrationsRepository.updateDocument(
      historyStateRegistration.id,
      document.id
    );

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    operatedAt: Date;
    status: StateRegistrationStatus;
    stateRegistration: string;
    governanceId: number;
    createdBy: number;
    document: Express.Multer.File;
    cnpj: string;
  }): Promise<any> {
    let document = null;

    if (data.document) {
      const documentUploaded = await this.storageService.uploadFile(
        data.document,
        this.containerName + data.cnpj
      );

      document = await this.documentsRepository.create({
        url: documentUploaded.fileName
      });
    }

    return this.historyStateRegistrationsRepository.create({
      operatedAt: data.operatedAt,
      createdBy: data.createdBy,
      governanceId: data.governanceId,
      stateRegistration: data.stateRegistration,
      status: data.status,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data.id);
    const editedBy = Number(data.editedBy);
    const operatedAt = new Date(String(data.operated_at));
    const stateRegistration = String(data.state_registration);
    const status = String(data.status) as StateRegistrationStatus;

    const history = await this.historyStateRegistrationsRepository.findById(id);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const stateRegistrationToUpdate: IUpdateStateRegistrationDTO = {
      id: history.id,
      editedBy,
      operatedAt,
      stateRegistration,
      status,
      version: history.version + 1
    };

    await this.historyStateRegistrationsRepository.update(stateRegistrationToUpdate);
  }
}
