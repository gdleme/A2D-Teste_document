import { Inject, Injectable } from '@nestjs/common';
import { StorageService } from 'storage';

import type { IDocumentsRepository } from '../../../../documents/repositories/DocumentsRepository/IDocumentsRepository';
import type { IHistoryNireAndCompanyTypesRepository } from '../../repositories/HistoryNireAndCompanyTypeRepository/historyNireAndCompanyType.repository.interface';
import type { ICreateHistoryNireService } from './ICreateHistoryNire.service';

@Injectable()
export class CreateHistoryNireService implements ICreateHistoryNireService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryNireAndCompanyTypesRepository')
    private readonly historyNireAndCompanyTypesRepository: IHistoryNireAndCompanyTypesRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async execute(params: ICreateHistoryNireService.Params): Promise<void> {
    const { nire, createdBy, cnpj, operatedAt, governanceId } = params;

    let document = null;

    if (params.document) {
      const documentUploaded = await this.storageService.uploadFile(
        params.document,
        this.containerName + cnpj
      );

      document = await this.documentsRepository.create({ url: documentUploaded.fileName });
    }

    await this.historyNireAndCompanyTypesRepository.createNire({
      nire,
      createdBy,
      operatedAt,
      documentId: document?.id,
      governanceId
    });
  }
}
