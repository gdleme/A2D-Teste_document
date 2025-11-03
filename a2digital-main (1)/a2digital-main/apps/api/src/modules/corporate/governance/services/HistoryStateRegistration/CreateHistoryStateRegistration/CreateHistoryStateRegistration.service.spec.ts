import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { ISintegraWSService } from 'sintegraws';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from 'src/modules/users/repositories/UsersRepository/implementations/Users.repository';

import { HistoryStateRegistrationStatusMap } from '../../../enums/HistoryStateRegistration.enum';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import type { IHistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/historyStateRegistration.repository.interface';
import { HistoryStateRegistrationsRepository } from '../../../repositories/HistoryStateRegistrationRepository/implementations/historyStateRegistration.repository';
import { CreateHistoryStateRegistrationService } from './CreateHistoryStateRegistration.service';
import type { ICreateHistoryStateRegistrationService } from './ICreateHistoryStateRegistration.service';

describe('CreateHistoryStateRegistrationService', () => {
  let usersRepository: IUsersRepository;
  let governancesRepository: IGovernancesRepository;
  let historyStateRegistrationsRepository: IHistoryStateRegistrationsRepository;
  let createHistoryStateRegistrationService: ICreateHistoryStateRegistrationService;
  let sintegraWSServiceMock: jest.Mocked<ISintegraWSService>;

  beforeEach(() => {
    usersRepository = new UsersRepository(undefined);

    governancesRepository = new GovernancesRepository(undefined);

    historyStateRegistrationsRepository = new HistoryStateRegistrationsRepository(undefined);

    sintegraWSServiceMock = { execute: jest.fn() };

    createHistoryStateRegistrationService = new CreateHistoryStateRegistrationService(
      usersRepository,
      governancesRepository,
      historyStateRegistrationsRepository,
      sintegraWSServiceMock
    );
  });

  it('should throw NotFoundException if user does not exist', async () => {
    const data = {
      userId: 'invalid-user-id',
      governanceId: 'valid-governance-id'
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(createHistoryStateRegistrationService.execute(data)).rejects.toThrow(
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

    await expect(createHistoryStateRegistrationService.execute(data)).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(usersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');

    expect(governancesRepository.findById).toHaveBeenCalledWith('invalid-governance-id', {
      historyStateRegistrations: true
    });
  });

  it('should throw BadRequestException when there is an error when querying SINTEGRA', async () => {
    usersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });

    governancesRepository.findById = jest
      .fn()
      .mockResolvedValueOnce({ id: 'valid-governance-id', cnpj: '12345678000195' });

    sintegraWSServiceMock.execute.mockRejectedValueOnce(new Error('Erro ao consultar o SINTEGRA'));

    await expect(
      createHistoryStateRegistrationService.execute({ userId: '123', governanceId: '456' })
    ).rejects.toThrow(new BadRequestException('Erro ao consultar o SINTEGRA'));
  });

  it('should create a new record if it does not find an existing one', async () => {
    const user = { id: 'valid-user-id' };
    const governance = {
      id: 'valid-governance-id',
      cnpj: '12345678000195',
      historyStateRegistrations: []
    };
    const sintegraResult = {
      inscricao_estadual: '123456789',
      situacao_ie: 'Ativo',
      porte_empresa: 'LARGE',
      regime_tributacao: 'SIMPLES',
      cnae_principal: { text: 'Comércio' },
      tipo_inscricao: 'MATRIZ'
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue(user);

    governancesRepository.findById = jest.fn().mockResolvedValueOnce(governance);

    governancesRepository.updateIsStateRegistration = jest.fn();

    sintegraWSServiceMock.execute.mockResolvedValueOnce(sintegraResult as any);

    historyStateRegistrationsRepository.findByGovernanceIdAndStateRegistration = jest
      .fn()
      .mockResolvedValueOnce(null);

    historyStateRegistrationsRepository.create = jest.fn();

    await createHistoryStateRegistrationService.execute({
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id'
    });

    expect(historyStateRegistrationsRepository.create).toHaveBeenCalledWith({
      version: 1,
      createdBy: 'valid-user-id',
      operatedAt: expect.any(Date),
      governanceId: 'valid-governance-id',
      companySize: 'LARGE',
      taxRegime: 'SIMPLES',
      registrationStatusAt: null,
      stateRegistration: '123456789',
      stateRegistrationType: 'MATRIZ',
      mainEconomicActivity: 'Comércio',
      status: HistoryStateRegistrationStatusMap['Ativo']
    });

    expect(governancesRepository.updateIsStateRegistration).toHaveBeenCalledWith(
      'valid-governance-id',
      true,
      null
    );
  });
});
