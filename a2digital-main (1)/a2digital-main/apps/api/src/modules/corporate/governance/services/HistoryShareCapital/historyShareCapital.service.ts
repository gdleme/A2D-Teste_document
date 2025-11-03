import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ShareCapitalType } from 'database';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateHistoryShareCapitalDTO } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryShareCapitalsRepository } from '../../repositories/HistoryShareCapitalRepository/historyShareCapital.repository.interface';

@Injectable()
export class HistoryShareCapitalService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryShareCapitalsRepository')
    private historyShareCapitalsRepository: IHistoryShareCapitalsRepository,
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

    return this.historyShareCapitalsRepository.listByGovernanceId({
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
    const historyShareCapital = await this.historyShareCapitalsRepository.findById(idNav);

    if (!historyShareCapital) {
      throw new NotFoundException(`History share capital with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyShareCapitalsRepository.updateDocument(historyShareCapital.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    governanceId: number;
    createdBy: number;
    operatedAt: Date;
    type: 'POSITIVE' | 'NEGATIVE';
    value: number;
    stock: number;
    holdedStock: number;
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

    return this.historyShareCapitalsRepository.create({
      governanceId: data.governanceId,
      createdAt,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      type: data.type,
      value: data.value,
      stock: data.stock,
      holdedStock: data.holdedStock,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const operatedAt = new Date(String(data['operated_at']));
    const type = String(data['type']) as 'POSITIVE' | 'NEGATIVE';
    const amount = Number(data['amount']);
    const stock = Number(data['stock']);
    const holdedStock = Number(data['holded_stock']);

    const history = await this.historyShareCapitalsRepository.findById(id);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    const shareCapitalToUpdate: IUpdateHistoryShareCapitalDTO = {
      id: history.id,
      type: type as ShareCapitalType,
      amount,
      holdedStock,
      version: history.version + 1,
      operatedAt,
      stock,
      editedBy
    };

    await this.historyShareCapitalsRepository.update(shareCapitalToUpdate);
  }
}
