import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { isValid } from 'date-fns';
import { parseExcelDate } from '../../../../../../shared/utils/date.utils';
import { XlsxService } from '../../../../../../shared/xlsx/services/xlsx.service';
import {
  type ILicensesRepository,
  ILicensesRepositoryToken
} from '../../../../../licenses/repositories/LicensesRepository/ILicensesRepository';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IBulkCreateHistoryLicenseService } from './IBulkCreateHistoryLicense.service';

@Injectable()
export class BulkCreateHistoryLicenseService implements IBulkCreateHistoryLicenseService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository,
    @Inject('IHistoryLicensesRepository')
    private readonly historyLicensesRepository: IHistoryLicensesRepository,
    @Inject(XlsxService)
    private readonly xlsxService: XlsxService
  ) {}

  public async execute(
    params: IBulkCreateHistoryLicenseService.Params
  ): Promise<IBulkCreateHistoryLicenseService.Result> {
    const { governanceId, createdBy, file } = params;

    if (!file) {
      throw new NotFoundException('Missing file');
    }

    const responseData = { success: 0, errors: [] };
    const data: { 'Data de emissão': string; 'Data de validade': string; Licença: string }[] =
      await this.xlsxService.readFile(file);

    for await (const item of data) {
      const licenseName = String(item['Licença']).trim() || null;

      const license = await this.licensesRepository.findByTitle(licenseName);

      if (!license) {
        responseData.errors.push({
          license: licenseName,
          error: `License with title = ${licenseName} not found`
        });
        continue;
      }

      const operatedAt = parseExcelDate(Number(item['Data de emissão']));

      if (!isValid(operatedAt)) {
        responseData.errors.push({
          license: licenseName,
          error: 'Invalid date format for "operated at". Expected format: yyyy-MM-dd'
        });
        continue;
      }

      const expiredAt = parseExcelDate(Number(item['Data de validade']));

      if (!isValid(expiredAt)) {
        responseData.errors.push({
          license: licenseName,
          error: 'Invalid date format for "expired at". Expected format: yyyy-MM-dd'
        });
        continue;
      }

      await this.historyLicensesRepository.create({
        documentIds: [],
        status: undefined,
        expiredAt: expiredAt,
        createdAt: new Date(),
        licenseId: license.id,
        createdBy: createdBy,
        operatedAt: operatedAt,
        governanceId: governanceId
      });

      responseData.success = responseData.success + 1;
    }

    return responseData;
  }
}
