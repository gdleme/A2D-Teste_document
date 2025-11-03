import { Inject, NotFoundException } from '@nestjs/common';
import type { CnpjStatuses } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateCnpjStatusDTO, IUpdateLegalNameDTO } from '../../dtos/UpdateHistories.dto';
import { ECnpjStatuses } from '../../enums/CnpjStatuses.enum';
import type { ICNPJStatusRepository } from '../../repositories/CNPJStatusRepository';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryLegalNamesRepository } from '../../repositories/HistoryLegalNameRepository/historyLegalName.repository.interface';

export class HistoryLegalNameService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryLegalNamesRepository')
    private historyLegalNamesRepository: IHistoryLegalNamesRepository,
    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject('CNPJStatusRepository')
    private cnpjStatusesRepository: ICNPJStatusRepository,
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

    return this.historyLegalNamesRepository.listByGovernanceId({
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
    const historyLegalName = await this.historyLegalNamesRepository.findLegalNameById(idNav);

    if (!historyLegalName) {
      throw new NotFoundException(`History legal name with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyLegalNamesRepository.updateDocument(historyLegalName.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    governanceId: number;
    createdBy: number;
    cnpjStatus: CnpjStatuses;
    legalName: string;
    operatedAt: Date;
    document: Express.Multer.File;
    cnpj: string;
  }) {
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

    return this.historyLegalNamesRepository.create({
      governanceId: data.governanceId,
      createdAt,
      legalName: data.legalName,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      cnpjStatus: data.cnpjStatus,
      documentId: document?.id
    });
  }

  public async updateLegalName(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data['editedBy']);

    const legalName = String(data['legal_name']);
    const operatedAt = new Date(String(data['operated_at']));

    const history = await this.historyLegalNamesRepository.findLegalNameById(id);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const legalNameToUpdated: IUpdateLegalNameDTO = {
      id: history.id,
      editedBy,
      legalName,
      operatedAt,
      version: history.version + 1
    };

    await this.historyLegalNamesRepository.updateLegalName(legalNameToUpdated);
  }

  public async updateCnpjStatus(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const status = String(ECnpjStatuses[data['status'] as CnpjStatuses]);
    const operatedAt = new Date(String(data['operated_at']));

    const [history, cnpjStatus] = await Promise.all([
      this.historyLegalNamesRepository.findCnpjStatusById(id),
      this.cnpjStatusesRepository.findByOrCreate(status)
    ]);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const cnpjStatusToUpdate: IUpdateCnpjStatusDTO = {
      cnpjStatusId: cnpjStatus.id,
      editedBy,
      id: history.id,
      operatedAt,
      version: history.version + 1
    };

    await this.historyLegalNamesRepository.updateCnpjStatus(cnpjStatusToUpdate);
  }

  public async download(documentId: string, cnpj: string) {
    const document = await this.documentsRepository.findById(documentId);

    if (!document) {
      throw new NotFoundException(`Document with id = ${documentId} not found`);
    }

    const download = await this.storageService.generateTemporaryUrl(
      document.url,
      this.containerName + cnpj
    );

    return download;
  }

  public async delete(documentId: string, cnpj: string) {
    const document = await this.documentsRepository.findById(documentId);

    if (!document) {
      throw new NotFoundException(`Document with id = ${documentId} not found`);
    }

    await this.storageService.deleteFile(document.url, this.containerName + cnpj);

    await this.documentsRepository.delete(document.id);
  }
}
