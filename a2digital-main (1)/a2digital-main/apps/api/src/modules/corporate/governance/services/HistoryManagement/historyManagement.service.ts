import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { GovernanceAdministratorProfile } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateHistoryManagementDTO } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryManagementsRepository } from '../../repositories/HistoryManagementRepository/historyManagement.repository.interface';

@Injectable()
export class HistoryManagementService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryManagementsRepository')
    private historyManagementsRepository: IHistoryManagementsRepository,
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
    endAt,
    startAt,
    createdAt,
    operatedAt
  }: {
    governanceId: string;
    search?: string;
    startAt?: string;
    endAt?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }) {
    const governance = await this.governancesRepository.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    return this.historyManagementsRepository.listByGovernanceId({
      governanceId: governance.id,
      search,
      endAt,
      startAt,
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
    const historyManagement = await this.historyManagementsRepository.findById(idNav);

    if (!historyManagement) {
      throw new NotFoundException(`History management with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyManagementsRepository.updateDocument(historyManagement.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    governanceId: number;
    managementId: string;
    userId: string;
    profile: GovernanceAdministratorProfile;
    name: string;
    operatedAt: Date;
    createdBy: number;
    cnpj?: string;
    leaveDate?: Date;
    termStartDate?: Date;
    termEndDate?: Date;
    document: Express.Multer.File;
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

    return this.historyManagementsRepository.create({
      governanceId: data.governanceId,
      profile: data.profile,
      name: data.name,
      operatedAt: data.operatedAt,
      createdBy: data.createdBy,
      cnpj: data.cnpj,
      leaveDate: data.leaveDate,
      termEndDate: data.termStartDate,
      termStartDate: data.termEndDate,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const profile = data['profile'] as GovernanceAdministratorProfile;
    const name = String(data['name']);
    const cnpj = data['cnpj'] ? String(data['cnpj']) : undefined;
    const leaveDate = data['leave_date'] ? new Date(String(data['leave_date'])) : undefined;
    const termStartDate = data['term_start_date']
      ? new Date(String(data['term_start_date']))
      : undefined;
    const termEndDate = data['term_end_date'] ? new Date(String(data['term_end_date'])) : undefined;
    const operatedAt = new Date(String(data['operated_at']));

    const history = await this.historyManagementsRepository.findById(id);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const dataToUpdate: IUpdateHistoryManagementDTO = {
      id: history.id,
      editedBy,
      profile,
      name,
      cnpj,
      operatedAt,
      leaveDate,
      termStartDate,
      termEndDate,
      version: history.version + 1
    };

    await this.historyManagementsRepository.update(dataToUpdate);
  }
}
