import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { render } from '@react-email/render';
import { format } from 'date-fns';
import { MailService } from 'mail';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { StorageService } from 'storage';
import { MunicipalRegistrationUpdate } from 'transactional';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import {
  type IHistoryMunicipalRegistrationsRepository,
  IHistoryMunicipalRegistrationsRepositoryToken
} from '../../../repositories/HistoryMunicipalRegistrationRepository';
import type { ICreateHistoryMunicipalRegistrationService } from './ICreateHistoryMunicipalRegistration.service';
@Injectable()
export class CreateHistoryMunicipalRegistrationService
  implements ICreateHistoryMunicipalRegistrationService
{
  private readonly containerName = 'governance-';

  constructor(
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,

    @Inject(IHistoryMunicipalRegistrationsRepositoryToken)
    private readonly historyMunicipalRegistrationsRepository: IHistoryMunicipalRegistrationsRepository,

    @Inject('IDocumentsRepository')
    private documentsRepository: IDocumentsRepository,

    @Inject(MailService)
    private readonly mailService: MailService,

    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async execute(
    params: ICreateHistoryMunicipalRegistrationService.Params
  ): Promise<ICreateHistoryMunicipalRegistrationService.Result> {
    let document = null;

    const governance = await this.governancesRepository.findById(params.governanceId, {
      city: { include: { state: true } },
      historyMunicipalRegistrations: true,
      governanceNotificationRecipient: true
    });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${params.governanceId} not found`);
    }

    if (params.document) {
      const documentUploaded = await this.storageService.uploadFile(
        params.document,
        this.containerName + governance.cnpj
      );

      document = await this.documentsRepository.create({ url: documentUploaded.fileName });
    }

    const historyMunicipalRegistration = await this.historyMunicipalRegistrationsRepository.create({
      status: params.status,
      contact: params.contact,
      documentId: document?.id,
      createdBy: params.createdBy,
      createdAt: params.createdAt,
      governanceId: governance.id,
      updatedAt: params.updatedAt,
      counterData: params.counterData,
      municipalRegistration: params.municipalRegistration,
      editedAt: governance.historyMunicipalRegistrations.length === 0 ? null : new Date(),
      editedBy: governance.historyMunicipalRegistrations.length === 0 ? null : params.createdBy,
      version:
        governance.historyMunicipalRegistrations.length === 0
          ? 1
          : governance.historyMunicipalRegistrations.length + 1
    });

    if (governance.historyMunicipalRegistrations.length > 0) {
      const html = await render(
        MunicipalRegistrationUpdate({
          cnpj: governance.cnpj,
          legalName: governance.legalName,
          state: governance.city.state.name,
          companyName: governance.owner.name,
          companyType: governance.companyType.title,
          updatedAt: format(new Date(), 'dd/MM/yyyy'),
          status: params.status ?? historyMunicipalRegistration.status,
          contact: params.contact ?? historyMunicipalRegistration.contact,
          counterData: params.counterData ?? historyMunicipalRegistration.counterData,
          createdAt: format(governance.historyMunicipalRegistrations[0].createdAt, 'dd/MM/yyyy'),
          municipalRegistration:
            params.municipalRegistration ?? historyMunicipalRegistration.municipalRegistration
        }),
        { pretty: true }
      );

      for await (const governanceNotificationRecipient of governance.governanceNotificationRecipient) {
        const to = [{ type: 'to', email: governanceNotificationRecipient.email }];

        await this.mailService.send({ html, subject: 'Atualização de Inscrição Municipal', to });
      }
    }

    return historyMunicipalRegistration;
  }
}
