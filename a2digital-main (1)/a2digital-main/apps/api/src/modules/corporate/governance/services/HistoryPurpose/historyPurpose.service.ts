import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateHistoryPurposeDTO } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryPurposesRepository } from '../../repositories/HistoryPurposeRepository/historyPurpose.repository.interface';

@Injectable()
export class HistoryPurposeService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryPurposesRepository')
    private historyPurposesRepository: IHistoryPurposesRepository,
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

    return this.historyPurposesRepository.listByGovernanceId({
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
  }: {
    idNav: string;
    file: Express.Multer.File;
    cnpj: string;
  }) {
    const historyPurpose = await this.historyPurposesRepository.findById(idNav);

    if (!historyPurpose) {
      throw new NotFoundException(`History purpose with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyPurposesRepository.updateDocument(historyPurpose.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    governanceId: number;
    createdBy: number;
    operatedAt: Date;
    purpose: string;
    purposeAt: Date;
    document: Express.Multer.File;
    cnpj: string;
  }): Promise<any> {
    let document = null;
    const createdAt = new Date();

    if (data.document) {
      const documentUploaded = await this.storageService.uploadFile(
        data.document,
        this.containerName + data.cnpj
      );

      document = await this.documentsRepository.create({
        url: documentUploaded.fileName
      });
    }

    return this.historyPurposesRepository.create({
      governanceId: data.governanceId,
      objectPurpose: data.purpose,
      objectPurposeAt: data.purposeAt,
      createdAt,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const objectPurpose = String(data['object_purpose']);
    const operatedAt = new Date(String(data['operated_at']));

    const history = await this.historyPurposesRepository.findById(id);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const purposeToUpdate: IUpdateHistoryPurposeDTO = {
      id: history.id,
      editedBy,
      objectPurpose,
      operatedAt,
      version: history.version + 1
    };

    await this.historyPurposesRepository.update(purposeToUpdate);
  }
}
