import { Inject, Injectable } from '@nestjs/common';
import { render } from '@react-email/render';
import { format, parse } from 'date-fns';
import { MailService } from 'mail';
import type { ISintegraWSService } from 'sintegraws';
import {
  EStateRegistrationStatusReversoTranslate,
  EStateRegistrationStatusTranslate
} from 'src/modules/governance/enums/StateRegistration.enum';
import {
  type IGovernanceHistoryStateRegistrationRepository,
  IGovernanceHistoryStateRegistrationRepositoryToken
} from 'src/modules/governance/storage/repositories/GovernanceHistoryStateRegistration';
import {
  type IGovernancesRepository,
  IGovernancesRepositoryToken
} from 'src/modules/governance/storage/repositories/GovernancesRepository';
import { StateRegistrationUpdate } from 'transactional';

import type { ICheckGovernanceStateRegistrationService } from '../interfaces/ICheckGovernanceStateRegistrationService';

@Injectable()
export class CheckGovernanceStateRegistrationService
  implements ICheckGovernanceStateRegistrationService
{
  constructor(
    @Inject(IGovernancesRepositoryToken)
    private readonly governancesRepository: IGovernancesRepository,

    @Inject(IGovernanceHistoryStateRegistrationRepositoryToken)
    private readonly governanceHistoryStateRegistrationRepository: IGovernanceHistoryStateRegistrationRepository,

    @Inject('ISintegraWSService')
    private readonly sintegraWsService: ISintegraWSService,

    @Inject(MailService)
    private readonly mailService: MailService
  ) {}

  public async execute(): Promise<ICheckGovernanceStateRegistrationService.Result> {
    const response = [];

    const governances = await this.governancesRepository.findAllWithStateRegistration();

    for await (const governance of governances) {
      if (governance.stateRegistration && governance.historyStateRegistrations.length) {
        const historyStateRegistration = governance.historyStateRegistrations.at(0);

        const result = await this.sintegraWsService.execute({ cnpj: governance.cnpj });

        if (result?.inscricao_estadual) {
          if (
            result.situacao_ie !==
            EStateRegistrationStatusTranslate[historyStateRegistration.status]
          ) {
            const operatedAt = parse(result.data_inicio_atividade, 'dd-MM-yyyy', new Date());
            const registrationStatusAt = parse(
              result?.data_situacao_cadastral,
              'dd-MM-yyyy',
              new Date()
            );

            const create = {
              governanceId: governance.id,
              createdBy: historyStateRegistration.createdBy,
              version: historyStateRegistration.version + 1,
              companySize: result?.porte_empresa ?? historyStateRegistration.companySize,
              taxRegime: result?.regime_tributacao ?? historyStateRegistration.taxRegime,
              stateRegistration:
                result?.inscricao_estadual ?? historyStateRegistration.stateRegistration,
              operatedAt: result?.data_inicio_atividade
                ? operatedAt
                : historyStateRegistration.operatedAt,
              stateRegistrationType:
                result?.tipo_inscricao ?? historyStateRegistration.stateRegistrationType,
              mainEconomicActivity:
                result?.cnae_principal?.text ?? historyStateRegistration.mainEconomicActivity,
              registrationStatusAt: result?.data_situacao_cadastral
                ? registrationStatusAt
                : historyStateRegistration.registrationStatusAt,
              status: result?.situacao_ie
                ? EStateRegistrationStatusReversoTranslate[result.situacao_ie]
                : historyStateRegistration.status
            };

            await this.governanceHistoryStateRegistrationRepository.create(create);

            const data = {
              cnpj: governance.cnpj,
              taxRegime: create.taxRegime,
              companySize: create.companySize,
              legalName: governance.legalName,
              state: governance.city.state.name,
              companyName: governance.owner.name,
              companyType: governance.companyType.title,
              stateRegistration: create.stateRegistration,
              mainEconomicActivity: create.mainEconomicActivity,
              stateRegistrationType: create.stateRegistrationType,
              operatedAt: format(create.operatedAt, 'dd/MM/yyyy'),
              status: EStateRegistrationStatusTranslate[create.status],
              registrationStatusAt: format(create.registrationStatusAt, 'dd/MM/yyyy')
            };

            const html = await render(StateRegistrationUpdate(data), { pretty: true });

            for await (const notificationRecipient of governance.governanceNotificationRecipient) {
              const to = [{ type: 'to', email: notificationRecipient.email }];

              await this.mailService.send({
                html,
                text: undefined,
                subject: 'Atualização de Inscrição Estadual',
                to
              });
            }

            response.push({
              ...data,
              recipients: governance.governanceNotificationRecipient.map((item) => item.email)
            });
          }
        }
      }
    }

    return response;
  }
}
