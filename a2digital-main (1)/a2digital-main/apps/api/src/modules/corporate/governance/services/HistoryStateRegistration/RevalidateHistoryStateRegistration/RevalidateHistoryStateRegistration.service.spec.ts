import { BadRequestException, NotFoundException } from '@nestjs/common';
import { StateRegistrationStatus } from 'database';
import type { MailService } from 'mail';
import type { ISintegraWSService } from 'sintegraws';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from 'src/modules/users/repositories/UsersRepository/implementations/Users.repository';

import { HistoryStateRegistrationStatusMap } from '../../../enums/HistoryStateRegistration.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import type { IHistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/historyStateRegistration.repository.interface';
import { HistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/implementations/historyStateRegistration.repository';
import type { IRevalidateHistoryStateRegistrationService } from './IRevalidateHistoryStateRegistration.service';
import { RevalidateHistoryStateRegistrationService } from './RevalidateHistoryStateRegistration.service';

jest.mock('@react-email/render', () => ({
  render: jest.fn()
}));

describe('RevalidateHistoryStateRegistrationService', () => {
  let usersRepository: IUsersRepository;
  let governancesRepository: IGovernancesRepository;
  let historyStateRegistrationsRepository: IHistoryStateRegistrationsRepository;
  let revalidateHistoryStateRegistrationService: IRevalidateHistoryStateRegistrationService;
  let mailServiceMock: jest.Mocked<MailService>;
  let sintegraWSServiceMock: jest.Mocked<ISintegraWSService>;

  beforeEach(() => {
    usersRepository = new UsersRepository(undefined);

    governancesRepository = new GovernancesRepository(undefined);

    historyStateRegistrationsRepository = new HistoryStateRegistrationsRepository(undefined);

    mailServiceMock = { send: jest.fn() } as unknown as jest.Mocked<MailService>;

    sintegraWSServiceMock = { execute: jest.fn() };

    revalidateHistoryStateRegistrationService = new RevalidateHistoryStateRegistrationService(
      usersRepository,
      governancesRepository,
      historyStateRegistrationsRepository,
      mailServiceMock,
      sintegraWSServiceMock
    );
  });

  it('should throw NotFoundException if user does not exist', async () => {
    const data = {
      userId: 'invalid-user-id',
      governanceId: 'valid-governance-id'
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(revalidateHistoryStateRegistrationService.execute(data)).rejects.toThrow(
      new NotFoundException(`User with id = ${data.userId} not found`)
    );

    expect(usersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    const data = {
      userId: 'valid-user-id',
      governanceId: 'invalid-governance-id'
    };
    usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });

    governancesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(revalidateHistoryStateRegistrationService.execute(data)).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(usersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');

    expect(governancesRepository.findById).toHaveBeenCalledWith('invalid-governance-id', {
      governanceNotificationRecipient: true,
      historyStateRegistrations: { take: 1, orderBy: { createdAt: 'desc' } }
    });
  });

  it('should throw BadRequestException when there is an error when querying SINTEGRA', async () => {
    usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });

    governancesRepository.findById = jest.fn().mockResolvedValueOnce({
      id: 'valid-governance-id',
      cnpj: '12345678000195',
      isActiveStateRegistration: true
    });

    sintegraWSServiceMock.execute.mockRejectedValueOnce(new Error('Erro ao consultar o SINTEGRA'));

    await expect(
      revalidateHistoryStateRegistrationService.execute({ userId: '123', governanceId: '456' })
    ).rejects.toThrow(new BadRequestException('Erro ao consultar o SINTEGRA'));
  });

  it('should throw BadRequestException when there is not active for state registration', async () => {
    usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });

    governancesRepository.findById = jest.fn().mockResolvedValueOnce({
      id: 'valid-governance-id',
      cnpj: '12345678000195',
      isActiveStateRegistration: false
    });

    await expect(
      revalidateHistoryStateRegistrationService.execute({ userId: '123', governanceId: '456' })
    ).rejects.toThrow(new BadRequestException('Governance is not active for state registration'));
  });

  it('should update existing record if status is different', async () => {
    const user = { id: 'valid-user-id' };
    const governance = {
      id: 'valid-governance-id',
      cnpj: '12345678000195',
      isActiveStateRegistration: true,
      owner: { id: 'valid-company-id', name: 'Empresa' },
      companyType: { id: 'valid-company-type-id', title: 'Company Type' },
      city: { id: 'valid-city-id', name: 'Cidade', state: { id: 'valid-state-id', name: 'SP' } },
      historyStateRegistrations: [
        {
          version: 1,
          operatedAt: new Date(),
          createdBy: 'valid-user-id',
          status: StateRegistrationStatus.NONE
        }
      ],
      governanceNotificationRecipient: []
    };
    const sintegraResult = {
      inscricao_estadual: '123456789',
      situacao_ie: 'Ativo',
      cnae_principal: {
        text: 'Cnae principal'
      },
      regime_tributacao: 'Simples Nacional',
      data_inicio_atividade: '18-12-2015',
      data_situacao_cadastral: '18-12-2015',
      porte_empresa: 'Grande',
      tipo_inscricao: 'Simples Nacional'
    };

    const existingHistoryStateRegistration = {
      id: 'valid-history-state-registration-id',
      status: 'INATIVA',
      version: 1
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue(user);

    governancesRepository.findById = jest.fn().mockResolvedValueOnce(governance);

    sintegraWSServiceMock.execute.mockResolvedValueOnce(sintegraResult as any);

    historyStateRegistrationsRepository.create = jest.fn();

    historyStateRegistrationsRepository.findByGovernanceIdAndStateRegistration = jest
      .fn()
      .mockResolvedValueOnce(existingHistoryStateRegistration);

    await revalidateHistoryStateRegistrationService.execute({
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id'
    });

    expect(historyStateRegistrationsRepository.create).toHaveBeenCalledWith({
      version: 2,
      createdBy: 'valid-user-id',
      operatedAt: expect.any(Date),
      stateRegistration: '123456789',
      governanceId: 'valid-governance-id',
      mainEconomicActivity: 'Cnae principal',
      registrationStatusAt: expect.any(Date),
      companySize: sintegraResult['porte_empresa'],
      taxRegime: sintegraResult['regime_tributacao'],
      status: HistoryStateRegistrationStatusMap['Ativo'],
      stateRegistrationType: sintegraResult['tipo_inscricao']
    });
  });
});
