import { Inject, NotFoundException } from '@nestjs/common';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateHistoryCompanyType, IUpdateHistoryNire } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryNireAndCompanyTypesRepository } from '../../repositories/HistoryNireAndCompanyTypeRepository/historyNireAndCompanyType.repository.interface';

export class HistoryNireAndCompanyTypeService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryNireAndCompanyTypesRepository')
    private historyNireAndCompanyTypesRepository: IHistoryNireAndCompanyTypesRepository,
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
    operatedAt: ESortTypes;
    createdAt: ESortTypes;
  }) {
    const governance = await this.governancesRepository.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    return this.historyNireAndCompanyTypesRepository.listByGovernanceId({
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
    const historyNireAndCompanyType =
      await this.historyNireAndCompanyTypesRepository.findById(idNav);

    if (!historyNireAndCompanyType) {
      throw new NotFoundException(`History nire or company type with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyNireAndCompanyTypesRepository.updateDocument(
      historyNireAndCompanyType.id,
      document.id
    );

    return {
      id: document.idNav
    };
  }
  // todo later
  public async create(data: {
    governanceId: number;
    createdBy: number;
    operatedAt: Date;
    companyType: string;
    nire: string;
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

    return this.historyNireAndCompanyTypesRepository.create({
      governanceId: data.governanceId,
      createdAt,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      companyType: data.companyType,
      nire: data.nire,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const editedBy = Number(data.editedBy);
    const companyTypeId = String(data['company_type_id']);
    const nireId = String(data['nire_id']);
    const nire = String(data['nire']);
    const companyType = String(data['company_type']);
    const operatedAt = new Date(String(data['operated_at']));

    const [nireHistory, companyTypeHistory] = await Promise.all([
      this.historyNireAndCompanyTypesRepository.findById(nireId),
      this.historyNireAndCompanyTypesRepository.findByCompanyTypeId(companyTypeId)
    ]);

    if (!nireHistory) {
      throw new NotFoundException(`History nire with id = ${nireId} not found`);
    }

    if (!companyTypeHistory) {
      throw new NotFoundException(`History company type with id = ${companyTypeId} not found`);
    }

    const nireToUpdate: IUpdateHistoryNire = {
      id: nireHistory.id,
      nire,
      editedBy,
      operatedAt,
      version: nireHistory.version + 1
    };

    const companyTypeToUpdate: IUpdateHistoryCompanyType = {
      id: companyTypeHistory.id,
      companyType,
      editedBy,
      operatedAt,
      version: companyTypeHistory.version + 1
    };

    await this.historyNireAndCompanyTypesRepository.updateNire(nireToUpdate);

    await this.historyNireAndCompanyTypesRepository.updateCompanyType(companyTypeToUpdate);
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
