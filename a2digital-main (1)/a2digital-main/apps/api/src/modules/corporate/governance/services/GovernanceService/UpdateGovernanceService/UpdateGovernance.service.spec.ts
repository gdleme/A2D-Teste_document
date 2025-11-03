import { NotFoundException } from '@nestjs/common';

import type { ICompaniesRepository } from '../../../../../companies/repositories/CompaniesRepository/ICompanies.repository';
import { FakeCompaniesRepository } from '../../../../../companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { IUsersRepository } from '../../../../../users/repositories/UsersRepository/IUsers.repository';
import { FakeUsersRepository } from '../../../../../users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { FakeGovernancesRepository } from '../../../repositories/GovernancesRepository/fakes/governance.repository.fake';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IUpdateGovernanceService } from './IUpdateGovernance.service';
import { UpdateGovernanceService } from './UpdateGovernance.service';

describe('UpdateGovernanceService', () => {
  let fakeUsersRepository: IUsersRepository;
  let fakeCompaniesRepository: ICompaniesRepository;
  let fakeGovernancesRepository: IGovernancesRepository;

  let updateGovernanceService: IUpdateGovernanceService;

  beforeEach(() => {
    fakeUsersRepository = new FakeUsersRepository(undefined);

    fakeGovernancesRepository = new FakeGovernancesRepository();

    fakeCompaniesRepository = new FakeCompaniesRepository(undefined);

    updateGovernanceService = new UpdateGovernanceService(
      fakeGovernancesRepository,
      fakeCompaniesRepository,
      fakeUsersRepository
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest
      .fn()
      .mockResolvedValue(null);

    await expect(
      updateGovernanceService.execute({
        isActive: undefined,
        userId: 'invalid-user-id',
        notificationRecipients: [],
        isActiveStateRegistration: undefined,
        governanceId: 'invalid-governance-id',
        isActiveMunicipalRegistration: undefined,
        netOfficeClientId: 'invalid-netOffice-client-id'
      })
    ).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      'invalid-governance-id'
    );
  });

  it('should throw NotFoundException if user does not exist', async () => {
    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest
      .fn()
      .mockResolvedValue({ id: 'valid-governance-id' });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(
      updateGovernanceService.execute({
        isActive: undefined,
        userId: 'invalid-user-id',
        governanceId: 'valid-governance-id',
        isActiveStateRegistration: undefined,
        isActiveMunicipalRegistration: undefined,
        netOfficeClientId: 'valid-netOffice-client-id',
        notificationRecipients: ['email@new-valid-user-id.com']
      })
    ).rejects.toThrow(new NotFoundException('User with id = invalid-user-id not found'));

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      'valid-governance-id'
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if company does not exist', async () => {
    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest
      .fn()
      .mockResolvedValue({ id: 'valid-governance-id' });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({ id: 'valid-user-id' });

    fakeCompaniesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

    await expect(
      updateGovernanceService.execute({
        isActive: undefined,
        userId: 'valid-user-id',
        notificationRecipients: [],
        governanceId: 'valid-governance-id',
        isActiveStateRegistration: undefined,
        isActiveMunicipalRegistration: undefined,
        netOfficeClientId: 'update-invalid-netOffice-client-id'
      })
    ).rejects.toThrow(
      new NotFoundException(
        'NetOffice client with id = update-invalid-netOffice-client-id not found'
      )
    );

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      'valid-governance-id'
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');

    expect(fakeCompaniesRepository.findByIdNav).toHaveBeenCalledWith(
      'update-invalid-netOffice-client-id'
    );
  });

  it('should update governance successfully', async () => {
    const params = {
      isActive: undefined,
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      isActiveStateRegistration: undefined,
      isActiveMunicipalRegistration: undefined,
      netOfficeClientId: 'update-valid-netOffice-client-id',
      notificationRecipients: ['email@email.com']
    };

    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      ownerId: 'old-valid-netOffice-client-id',
      owner: { idNav: 'old-valid-netOffice-client-id' },
      governanceNotificationRecipient: [
        { id: 'valid-governance-notification-recipient-id', email: 'email2@email.com' }
      ]
    });

    fakeCompaniesRepository.findByIdNav = jest.fn().mockResolvedValue({
      id: 'update-valid-netOffice-client-id'
    });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({
      id: 'valid-user-id'
    });

    fakeGovernancesRepository.update = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });

    const result = await updateGovernanceService.execute(params);

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      params.governanceId
    );

    expect(fakeCompaniesRepository.findByIdNav).toHaveBeenCalledWith(params.netOfficeClientId);

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith(params.userId);

    expect(fakeGovernancesRepository.update).toHaveBeenCalledWith({
      id: 'valid-governance-id',
      ownerId: 'update-valid-netOffice-client-id',
      updatedBy: 'valid-user-id',
      notificationRecipientsToAdd: ['email@email.com'],
      notificationRecipientsToRemoveIds: ['valid-governance-notification-recipient-id']
    });

    expect(result).toEqual({
      id: 'valid-governance-id',
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });
  });

  it('should be possible to successfully disable governance', async () => {
    const params = {
      isActive: false,
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      isActiveStateRegistration: undefined,
      isActiveMunicipalRegistration: undefined,
      netOfficeClientId: 'update-valid-netOffice-client-id',
      notificationRecipients: ['email@email.com']
    };

    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      ownerId: 'old-valid-netOffice-client-id',
      owner: { idNav: 'old-valid-netOffice-client-id' }
    });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({
      id: 'valid-user-id'
    });

    fakeGovernancesRepository.update = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      isActive: false,
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });

    const result = await updateGovernanceService.execute(params);

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      params.governanceId
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith(params.userId);

    expect(fakeGovernancesRepository.update).toHaveBeenCalledWith({
      isActive: false,
      id: 'valid-governance-id',
      updatedBy: 'valid-user-id'
    });

    expect(result).toEqual({
      isActive: false,
      id: 'valid-governance-id',
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });
  });

  it('should be possible to successfully activate governance', async () => {
    const params = {
      isActive: true,
      userId: 'valid-user-id',
      governanceId: 'valid-governance-id',
      isActiveStateRegistration: undefined,
      isActiveMunicipalRegistration: undefined,
      netOfficeClientId: 'update-valid-netOffice-client-id',
      notificationRecipients: ['email@email.com']
    };

    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest.fn().mockResolvedValue({
      isActive: false,
      id: 'valid-governance-id',
      ownerId: 'old-valid-netOffice-client-id',
      owner: { idNav: 'old-valid-netOffice-client-id' }
    });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({
      id: 'valid-user-id'
    });

    fakeGovernancesRepository.update = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      isActive: true,
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });

    const result = await updateGovernanceService.execute(params);

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      params.governanceId
    );

    expect(fakeUsersRepository.findUserById).toHaveBeenCalledWith(params.userId);

    expect(fakeGovernancesRepository.update).toHaveBeenCalledWith({
      isActive: true,
      id: 'valid-governance-id',
      updatedBy: 'valid-user-id'
    });

    expect(result).toEqual({
      isActive: true,
      id: 'valid-governance-id',
      updatedBy: 'new-valid-user-id',
      ownerId: 'new-valid-netOffice-client-id'
    });
  });

  it('should be possible to deactivate state registration', async () => {
    const params = {
      isActive: undefined,
      userId: 'valid-user-id',
      isActiveStateRegistration: false,
      governanceId: 'valid-governance-id',
      isActiveMunicipalRegistration: undefined,
      netOfficeClientId: 'valid-netOffice-client-id',
      notificationRecipients: []
    };

    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest.fn().mockResolvedValue({
      isActive: false,
      id: 'valid-governance-id',
      ownerId: 'valid-netOffice-client-id'
    });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({
      id: 'valid-user-id'
    });

    fakeGovernancesRepository.update = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      isActiveStateRegistration: false,
      isActiveStateRegistrationAt: new Date()
    });

    const result = await updateGovernanceService.execute(params);

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      params.governanceId
    );

    expect(fakeGovernancesRepository.update).toHaveBeenCalledWith({
      id: params.governanceId,
      updatedBy: 'valid-user-id',
      isActiveStateRegistration: false,
      isActiveStateRegistrationAt: expect.any(Date)
    });

    expect(result).toEqual({
      id: 'valid-governance-id',
      isActiveStateRegistration: false,
      isActiveStateRegistrationAt: expect.any(Date)
    });
  });

  it('should be possible to deactivate municipal registration', async () => {
    const params = {
      isActive: undefined,
      userId: 'valid-user-id',
      isActiveStateRegistration: undefined,
      governanceId: 'valid-governance-id',
      isActiveMunicipalRegistration: false,
      netOfficeClientId: 'valid-netOffice-client-id',
      notificationRecipients: []
    };

    fakeGovernancesRepository.findByIdWithNotificationRecipients = jest.fn().mockResolvedValue({
      isActive: false,
      id: 'valid-governance-id',
      ownerId: 'valid-netOffice-client-id'
    });

    fakeUsersRepository.findUserById = jest.fn().mockResolvedValue({
      id: 'valid-user-id'
    });

    fakeGovernancesRepository.update = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      isActiveMunicipalRegistration: false,
      isActiveMunicipalRegistrationAt: new Date()
    });

    const result = await updateGovernanceService.execute(params);

    expect(fakeGovernancesRepository.findByIdWithNotificationRecipients).toHaveBeenCalledWith(
      params.governanceId
    );

    expect(fakeGovernancesRepository.update).toHaveBeenCalledWith({
      id: params.governanceId,
      updatedBy: 'valid-user-id',
      isActiveMunicipalRegistration: false,
      isActiveMunicipalRegistrationAt: expect.any(Date)
    });

    expect(result).toEqual({
      id: 'valid-governance-id',
      isActiveMunicipalRegistration: false,
      isActiveMunicipalRegistrationAt: expect.any(Date)
    });
  });
});
