import { Inject, Injectable } from '@nestjs/common';
import {
  type IInstitutionsRepository,
  IInstitutionsRepositoryToken
} from 'src/modules/institutions/repositories/IInstitutions.repository';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import type { License } from '../../entities/License.entity';
import {
  type ILicensesRepository,
  ILicensesRepositoryToken
} from '../../repositories/LicensesRepository/ILicensesRepository';
import type { IBulkCreateLicenseService } from './IBulkCreateLicense.service';

@Injectable()
export class BulkCreateLicenseService implements IBulkCreateLicenseService {
  constructor(
    @Inject(ILicensesRepositoryToken)
    private readonly licensesRepository: ILicensesRepository,
    @Inject(IInstitutionsRepositoryToken)
    private readonly institutionsRepository: IInstitutionsRepository,
    @Inject(XlsxService)
    private readonly xlsxService: XlsxService
  ) {}
  public async execute(
    params: IBulkCreateLicenseService.Params
  ): Promise<IBulkCreateLicenseService.Response> {
    const responseData = { success: 0, errors: [] };

    const data: {
      Licença: string;
      'Órgão do governo': string;
      Fase: string;
      Notificação: string;
    }[] = await this.xlsxService.readFile(params);

    console.log(JSON.stringify(data, null, 2));
    await Promise.all(
      data.map(async (item) => {
        if (item['Licença'] && item['Órgão do governo'] && item['Notificação'] && item['Fase']) {
          const daysBeforeNotification = String(item['Notificação'].trim())
            .replace(/\s+/g, '')
            .split(',')
            .map(Number);

          try {
            const license = await this.licensesRepository.findByTitle(item['Licença'].trim());

            if (license) {
              await this.updateLicense(license, {
                title: item['Licença'],
                phase: item['Fase'],
                daysBeforeNotification,
                institution: item['Órgão do governo']
              });
              responseData.success++;
            } else {
              await this.createLicense({
                title: item['Licença'],
                phase: item['Fase'],
                daysBeforeNotification,
                institution: item['Órgão do governo']
              });
              responseData.success++;
            }
          } catch (error) {
            responseData.errors.push(
              `Error processing item: ${JSON.stringify(item, null, 2)} - ${error.message}`
            );
          }
        } else {
          responseData.errors.push(`Invalid item: ${JSON.stringify(item, null, 2)}`);
        }
      })
    );

    return responseData;
  }

  private async updateLicense(
    license: License,
    item: { title: string; phase: string; daysBeforeNotification: number[]; institution: string }
  ): Promise<void> {
    if (license.institution.title !== item.institution) {
      let institution = await this.institutionsRepository.findByTitle(item.institution);

      if (!institution) {
        institution = await this.institutionsRepository.create({ title: item.institution });
      }

      license.institutionId = institution.id;
    }

    await this.licensesRepository.update({
      id: license.idNav,
      title: item.title,
      phase: item.phase,
      daysBeforeNotification: item.daysBeforeNotification,
      institutionId: license.institution.id
    });
  }

  private async createLicense(item: {
    title: string;
    phase: string;
    daysBeforeNotification: number[];
    institution: string;
  }): Promise<void> {
    let institution = await this.institutionsRepository.findByTitle(item.institution);

    if (!institution) {
      institution = await this.institutionsRepository.create({ title: item.institution });
    }

    await this.licensesRepository.create({
      title: item.title,
      phase: item.phase,
      institutionId: institution.id,
      daysBeforeNotification: item.daysBeforeNotification
    });
  }
}
