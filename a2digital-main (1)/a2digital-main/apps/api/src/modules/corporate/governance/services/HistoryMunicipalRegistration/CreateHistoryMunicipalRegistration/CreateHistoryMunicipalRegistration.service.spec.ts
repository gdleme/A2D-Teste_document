import { NotFoundException } from '@nestjs/common';
import { MailService } from 'mail';
import type { IDocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/IDocumentsRepository';
import { DocumentsRepository } from 'src/modules/documents/repositories/DocumentsRepository/implementations/DocumentsRepository';
import { StorageService } from 'storage';

import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import { GovernancesRepository } from '../../../repositories/GovernancesRepository/implementations/governance.repository';
import {
  HistoryMunicipalRegistrationsRepository,
  type IHistoryMunicipalRegistrationsRepository
} from '../../../repositories/HistoryMunicipalRegistrationRepository';
import { CreateHistoryMunicipalRegistrationService } from './CreateHistoryMunicipalRegistration.service';
import type { ICreateHistoryMunicipalRegistrationService } from './ICreateHistoryMunicipalRegistration.service';

jest.mock('@react-email/render', () => ({
  render: jest.fn()
}));

describe('CreateHistoryMunicipalRegistrationService', () => {
  let governancesRepository: IGovernancesRepository;
  let historyMunicipalRegistrationsRepository: IHistoryMunicipalRegistrationsRepository;
  let documentsRepository: IDocumentsRepository;
  let storageService: StorageService;
  let mailService: MailService;

  let service: ICreateHistoryMunicipalRegistrationService;

  beforeEach(() => {
    governancesRepository = new GovernancesRepository(undefined);

    historyMunicipalRegistrationsRepository = new HistoryMunicipalRegistrationsRepository(
      undefined
    );

    documentsRepository = new DocumentsRepository(undefined);

    storageService = new StorageService();

    mailService = new MailService();

    service = new CreateHistoryMunicipalRegistrationService(
      governancesRepository,
      historyMunicipalRegistrationsRepository,
      documentsRepository,
      mailService,
      storageService
    );
  });

  it('should throw NotFoundException if governance does not exist', async () => {
    const data = {
      governanceId: 'invalid-governance-id',
      createdBy: Number('valid-user-id'),
      status: 'active',
      contact: 'test',
      counterData: 'data',
      municipalRegistration: 'reg123',
      document: { originalname: 'file.pdf' } as Express.Multer.File
    };

    governancesRepository.findById = jest.fn().mockResolvedValue(null);

    await expect(service.execute(data)).rejects.toThrow(
      new NotFoundException('Governance with id = invalid-governance-id not found')
    );

    expect(governancesRepository.findById).toHaveBeenCalledWith('invalid-governance-id', {
      city: { include: { state: true } },
      historyMunicipalRegistrations: true,
      governanceNotificationRecipient: true
    });
  });

  it('should create a municipal history record with document', async () => {
    governancesRepository.findById = jest.fn().mockResolvedValue({
      id: 'valid-governance-id',
      cnpj: '123456',
      historyMunicipalRegistrations: []
    });

    storageService.uploadFile = jest.fn().mockResolvedValue({ fileName: 'file.pdf' });

    documentsRepository.create = jest
      .fn()
      .mockResolvedValue({ id: 'valid-document-id', url: 'file.pdf' });

    historyMunicipalRegistrationsRepository.create = jest
      .fn()
      .mockResolvedValue({ id: 'valid-history-municipal-registration-id' });

    const result = await service.execute({
      governanceId: '123',
      status: 'active',
      createdBy: 1,
      contact: 'test',
      counterData: 'data',
      municipalRegistration: 'reg123',
      document: { originalname: 'file.pdf' } as Express.Multer.File
    });

    expect(result).toEqual({ id: 'valid-history-municipal-registration-id' });

    expect(documentsRepository.create).toHaveBeenCalled();

    expect(historyMunicipalRegistrationsRepository.create).toHaveBeenCalled();
  });

  it('should send emails to all governance notification recipients', async () => {
    const mockGovernance = {
      id: 'valid-governance-id',
      cnpj: '123456',
      legalName: 'Empresa Teste',
      city: { state: { name: 'SP' } },
      owner: { name: 'Empresa Name' },
      companyType: { title: 'Empresa Teste' },
      historyMunicipalRegistrations: [{ createdAt: new Date() }],
      governanceNotificationRecipient: [
        { email: 'recipient1@example.com' },
        { email: 'recipient2@example.com' }
      ]
    };

    governancesRepository.findById = jest.fn().mockResolvedValue(mockGovernance);

    historyMunicipalRegistrationsRepository.create = jest
      .fn()
      .mockResolvedValue({ id: 'history-id' });

    mailService.send = jest.fn().mockResolvedValue(true);

    await service.execute({
      status: 'active',
      createdBy: 1,
      counterData: 'data',
      document: undefined,
      contact: 'test@example.com',
      municipalRegistration: 'reg123',
      governanceId: 'valid-governance-id'
    });

    expect(mailService.send).toHaveBeenCalledTimes(2);

    expect(mailService.send).toHaveBeenCalledWith(
      expect.objectContaining({ to: [{ type: 'to', email: 'recipient1@example.com' }] })
    );

    expect(mailService.send).toHaveBeenCalledWith(
      expect.objectContaining({ to: [{ type: 'to', email: 'recipient2@example.com' }] })
    );
  });
});
