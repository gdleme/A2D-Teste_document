import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { render } from '@react-email/render';
import { format, parse } from 'date-fns';
import { MailService } from 'mail';
import type { ISintegraWSService } from 'sintegraws';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { StateRegistrationUpdate } from 'transactional';

import { HistoryStateRegistrationStatusMap } from '../../../enums/HistoryStateRegistration.enum';
import { EStateRegistrationStatusTranslate } from '../../../enums/StateRegistration.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/historyStateRegistration.repository.interface';
import type { IRevalidateHistoryStateRegistrationService } from './IRevalidateHistoryStateRegistration.service';

@Injectable()
export class RevalidateHistoryStateRegistrationService
  implements IRevalidateHistoryStateRegistrationService
{
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('IHistoryStateRegistrationsRepository')
    private readonly historyStateRegistrationsRepository: IHistoryStateRegistrationsRepository,

    @Inject(MailService)
    private readonly mailService: MailService,
    @Inject('ISintegraWSService')
    private readonly sintegraWSService: ISintegraWSService
  ) {}
  public async execute(
    params: IRevalidateHistoryStateRegistrationService.Params
  ): Promise<IRevalidateHistoryStateRegistrationService.Result> {
    const users = await this.usersRepository.findUserById(params.userId);

    if (!users) {
      throw new NotFoundException(`User with id = ${params.userId} not found`);
    }

    const governance = await this.governancesRepository.findById(params.governanceId, {
      governanceNotificationRecipient: true,
      historyStateRegistrations: { take: 1, orderBy: { createdAt: 'desc' } }
    });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${params.governanceId} not found`);
    }

    if (!governance.isActiveStateRegistration) {
      throw new BadRequestException('Governance is not active for state registration');
    }

    try {
      const result = await this.sintegraWSService.execute({ cnpj: governance.cnpj });

      if (result?.inscricao_estadual) {
        const historyStateRegistration = governance.historyStateRegistrations.at(0);

        if (
          historyStateRegistration.status !==
          HistoryStateRegistrationStatusMap[result['situacao_ie']]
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
            status: result?.situacao_ie
              ? HistoryStateRegistrationStatusMap[result.situacao_ie]
              : historyStateRegistration.status,
            registrationStatusAt: result?.data_situacao_cadastral
              ? registrationStatusAt
              : historyStateRegistration.registrationStatusAt
          };

          await this.historyStateRegistrationsRepository.create(create);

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
        }
      }
    } catch (error) {
      throw new BadRequestException(error.message || 'Erro desconhecido ao consultar o SINTEGRA.');
    }
  }
}
