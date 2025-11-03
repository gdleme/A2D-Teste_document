import { randomInt, randomUUID } from 'crypto';
import type { HistoryGovernanceLicense, License } from 'database';
import type { ICreateHistoryLicenseDTO } from '../../../dtos/CreateHistories';
import type { ListHistoryLicense } from '../../../dtos/ListHistoryLicense.dto';
import type { IUpdateHistoryLicenseDTO } from '../../../dtos/UpdateHistories.dto';
import type { ESortTypes } from '../../../enums/SortTypes.enum';
import type { IHistoryLicensesRepository } from '../historyLicense.repository.interface';

export class FakeHistoryLicenseRepository implements IHistoryLicensesRepository {
  private historyLicenses: HistoryGovernanceLicense[] = [];
  private licenses: License[] = [];

  public async listByGovernanceId(filters: {
    governanceId: number;
    search?: string;
    createdAt: ESortTypes;
    operatedAt: ESortTypes;
  }): Promise<ListHistoryLicense[]> {
    return this.historyLicenses
      .filter((license) => license.governanceId === filters.governanceId)
      .map((historyLicense) => ({
        ...historyLicense,
        license: this.licenses.find((license) => license.id === historyLicense.licenseId)
      })) as ListHistoryLicense[];
  }

  public async findById(id: string): Promise<HistoryGovernanceLicense> {
    return this.historyLicenses.find((license) => license.idNav === id) || null;
  }

  public async updateDocument(id: number, _documentId: number): Promise<void> {
    const historyLicenseIndex = this.historyLicenses.findIndex((license) => license.id === id);

    this.historyLicenses[historyLicenseIndex] = { ...this.historyLicenses[historyLicenseIndex] };
  }

  public async create(
    data: ICreateHistoryLicenseDTO
  ): Promise<HistoryGovernanceLicense & { license: License }> {
    const license: License = {
      id: randomInt(20),
      idNav: randomUUID(),
      daysBeforeNotification: [],
      title: data.licenseId.toString(),
      institutionId: 1,
      phase: 'create phase',
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.licenses.push(license);

    const historyLicense = {
      id: randomInt(20),
      idNav: randomUUID(),
      governanceId: data.governanceId,
      expiredAt: data.expiredAt,
      issuedAt: data.operatedAt,
      licenseId: license.id,
      version: 1,
      documentId: null,
      editedAt: null,
      editedBy: null,
      status: null,
      createdBy: data.createdBy,
      operatedAt: data.operatedAt,
      createdAt: data.createdAt,
      updatedAt: data.createdAt
    };

    this.historyLicenses.push(historyLicense);

    return {
      ...historyLicense,
      license
    };
  }

  public async update(data: IUpdateHistoryLicenseDTO): Promise<void> {
    const historyLicenseIndex = this.historyLicenses.findIndex((license) => license.id === data.id);
    const licenseIndex = this.licenses.findIndex(
      (license) => license.id === this.historyLicenses[historyLicenseIndex].licenseId
    );

    this.licenses[licenseIndex] = {
      ...this.licenses[licenseIndex]
    };

    this.historyLicenses[historyLicenseIndex] = {
      ...this.historyLicenses[historyLicenseIndex],
      operatedAt: data.operatedAt,
      editedBy: data.editedBy,
      editedAt: new Date(),
      version: data.version,
      updatedAt: new Date()
    };
  }

  public async listByCompanyId(_filters: { companyId: number; search?: string }): Promise<
    HistoryGovernanceLicense[]
  > {
    return this.historyLicenses;
  }
}
