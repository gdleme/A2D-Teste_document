import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { isValid } from 'date-fns';

import { parseExcelDate } from '../../../../../../shared/utils/date.utils';
import { XlsxService } from '../../../../../../shared/xlsx/services/xlsx.service';
import type { ICitiesRepository } from '../../../../../addresses/repositories/CitiesRepository/ICities.repository';
import { HistoryGovernanceBranchService } from '../historyGovernanceBranch.service';
import type { IBulkCreateHistoryGovernanceBranchService } from './IBulkCreateHistoryGovernanceBranch.service';

@Injectable()
export class BulkCreateHistoryGovernanceBranchService
  implements IBulkCreateHistoryGovernanceBranchService
{
  constructor(
    @Inject(HistoryGovernanceBranchService)
    private readonly historyGovernanceBranchService: HistoryGovernanceBranchService,

    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository,

    @Inject(XlsxService)
    private readonly xlsxService: XlsxService
  ) {}

  public async execute(
    params: IBulkCreateHistoryGovernanceBranchService.Params
  ): Promise<IBulkCreateHistoryGovernanceBranchService.Result> {
    const { governanceId, file, createdBy } = params;

    if (!file) {
      throw new BadRequestException('Missing file');
    }

    const responseData = { success: 0, errors: [] };

    const data: Record<string, unknown>[] = await this.xlsxService.readFile(file);

    for await (const item of data) {
      const validationErrors = this.validateRow(item);

      if (validationErrors.length > 0) {
        responseData.errors.push({ cnpj: item['CNPJ'] || null, errors: validationErrors });

        continue;
      }

      const city = await this.citiesRepository.findByName(String(item['Cidade']).trim());

      if (!city) {
        responseData.errors.push({
          cnpj: item['CNPJ'] || null,
          errors: [`City with = ${item['Cidade']} not found`]
        });

        continue;
      }

      try {
        await this.historyGovernanceBranchService.create({
          createdBy,
          governanceId,
          activities: '',
          cityId: city.idNav,
          document: undefined,
          constitutionAt: new Date(),
          nire: String(item['NIRE']).trim(),
          address: String(item['Endereço']).trim(),
          complement: String(item['Complemento']).trim(),
          cnpj: String(item['CNPJ']).trim().replace(/\D/g, ''),
          zipCode: String(item['CEP']).trim().replace(/\D/g, ''),
          registrationAt: parseExcelDate(Number(item['Data de abertura']))
        });

        responseData.success = responseData.success + 1;
      } catch (error) {
        responseData.errors.push({ cnpj: item['CNPJ'] || null, error: error.message });

        continue;
      }
    }

    return responseData;
  }

  private validateRow(row: Record<string, unknown>): string[] {
    const requiredFields = {
      'Data de abertura': 'Operated at column is missing',
      CNPJ: 'CNPJ column is missing',
      NIRE: 'NIRE column is missing',
      Endereço: 'Address column is missing',
      Complemento: 'Complement column is missing',
      CEP: 'Zip code column is missing',
      UF: 'State column is missing',
      Cidade: 'City column is missing',
      País: 'Country column is missing'
    };

    const errors: string[] = [];
    for (const [field, errorMessage] of Object.entries(requiredFields)) {
      if (!row[field]) {
        errors.push(errorMessage);
      }
    }

    if (row['Data de abertura']) {
      const parsedDate = parseExcelDate(Number(row['Data de abertura']));

      if (!isValid(parsedDate)) {
        errors.push('Invalid date format for "Data de abertura". Expected format: yyyy/MM/dd.');
      }
    }

    return errors;
  }
}
