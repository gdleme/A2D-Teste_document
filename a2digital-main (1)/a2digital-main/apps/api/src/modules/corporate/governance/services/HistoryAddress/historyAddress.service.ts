import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { ESortTypes } from 'src/modules/corporate/governance/enums/SortTypes.enum';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import type { IUpdateHistoryAddressDTO } from '../../dtos/UpdateHistories.dto';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryAddressesRepository } from '../../repositories/HistoryAddressRepository/historyAddress.repository.interface';

@Injectable()
export class HistoryAddressService {
  private readonly containerName = 'governance-';
  constructor(
    @Inject('IHistoryAddressesRepository')
    private historyAddressesRepository: IHistoryAddressesRepository,
    @Inject('IGovernancesRepository')
    private governancesRepository: IGovernancesRepository,
    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,
    @Inject('ICitiesRepository')
    private citiesRepository: ICitiesRepository,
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

    return this.historyAddressesRepository.listByGovernanceId({
      governanceId: governance.id,
      search,
      sortCreatedAt: createdAt,
      sortOperatedAt: operatedAt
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
    const historyAddress = await this.historyAddressesRepository.findById(idNav);

    if (!historyAddress) {
      throw new NotFoundException(`History address with id = ${idNav} not found`);
    }

    const documentUploaded = await this.storageService.uploadFile(file, this.containerName + cnpj);

    const document = await this.documentsRepository.create({
      url: documentUploaded.fileName
    });

    await this.historyAddressesRepository.updateDocument(historyAddress.id, document.id);

    return {
      id: document.idNav
    };
  }

  public async create(data: {
    operatedAt: Date;
    address: string;
    complement: string;
    zipCode: string;
    governanceId: number;
    createdBy: number;
    cityId: string;
    stateId: string;
    countryId: string;
    document: Express.Multer.File;
    cnpj: string;
  }): Promise<any> {
    let document = null;
    const createdAt = new Date();

    const city = await this.citiesRepository.findByIdNav(data.cityId);

    if (!city) {
      throw new NotFoundException(`City with id = ${data.cityId} not found`);
    }

    if (data.document) {
      const documentUploaded = await this.storageService.uploadFile(
        data.document,
        this.containerName + data.cnpj
      );

      document = await this.documentsRepository.create({
        url: documentUploaded.fileName
      });
    }

    return this.historyAddressesRepository.create({
      governanceId: data.governanceId,
      createdAt,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      address: data.address,
      complement: data.complement,
      zipcode: data.zipCode,
      cityId: city.id,
      documentId: document?.id
    });
  }

  public async update(data: Record<string, unknown>) {
    const id = String(data['id']);
    const editedBy = Number(data.editedBy);
    const operatedAt = new Date(String(data['operated_at']));
    const address = String(data['address']);
    const complement = String(data['complement']);
    const zipCode = String(data['zip_code']);
    const cityId = String(data['city_id']);

    const [history, city] = await Promise.all([
      this.historyAddressesRepository.findById(id),
      this.citiesRepository.findByIdNav(cityId)
    ]);

    if (!history) {
      throw new NotFoundException(`History with id = ${id} not found`);
    }

    if (!city) {
      throw new NotFoundException(`City with id = ${cityId} not found`);
    }

    const addressToUpdate: IUpdateHistoryAddressDTO = {
      id: history.id,
      editedBy,
      operatedAt,
      address,
      complement,
      zipCode,
      cityId: city.id,
      version: history.version + 1
    };

    await this.historyAddressesRepository.update(addressToUpdate);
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
