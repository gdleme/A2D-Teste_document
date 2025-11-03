import { BadRequestException, Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { parse } from 'date-fns';
import type { ISintegraWSService } from 'sintegraws';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

import { HistoryStateRegistrationStatusMap } from '../../../enums/HistoryStateRegistration.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/historyStateRegistration.repository.interface';
import type { ICreateHistoryStateRegistrationService } from './ICreateHistoryStateRegistration.service';

@Injectable()
export class CreateHistoryStateRegistrationService implements ICreateHistoryStateRegistrationService {
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('IHistoryStateRegistrationsRepository')
    private readonly historyStateRegistrationsRepository: IHistoryStateRegistrationsRepository,

    @Inject('ISintegraWSService')
    private readonly sintegraWSService: ISintegraWSService
  ) {}
  public async execute(params: ICreateHistoryStateRegistrationService.Params): Promise<ICreateHistoryStateRegistrationService.Result> {
    const users = await this.usersRepository.findUserById(params.userId);

    if (!users) {
      throw new NotFoundException(`User with id = ${params.userId} not found`);
    }

    const governance = await this.governancesRepository.findById(params.governanceId, { historyStateRegistrations: true });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${params.governanceId} not found`);
    }

    try {
      const result = await this.sintegraWSService.execute({ cnpj: governance.cnpj });

      if (!result?.inscricao_estadual) {
        throw new BadRequestException(`State registration not found for the company with CNPJ = ${governance.cnpj}.`);
      }

      await this.historyStateRegistrationsRepository.create({
        createdBy: users.id,
        governanceId: governance.id,
        companySize: result?.porte_empresa ?? null,
        taxRegime: result?.regime_tributacao ?? null,
        stateRegistration: result?.inscricao_estadual ?? null,
        stateRegistrationType: result?.tipo_inscricao ?? null,
        version: governance.historyStateRegistrations.length + 1,
        mainEconomicActivity: result?.cnae_principal?.text ?? null,
        status: result?.situacao_ie ? HistoryStateRegistrationStatusMap[result.situacao_ie] : null,
        operatedAt: result?.data_inicio_atividade ? parse(result.data_inicio_atividade, 'dd-MM-yyyy', new Date()) : new Date(),
        registrationStatusAt: result?.data_situacao_cadastral ? parse(result?.data_situacao_cadastral, 'dd-MM-yyyy', new Date()) : null
      });

      await this.governancesRepository.updateIsStateRegistration(governance.id, true, null);
    } catch (error) {
      throw new InternalServerErrorException(error.message || 'Erro desconhecido ao consultar o SINTEGRA.');
    }
  }
}
