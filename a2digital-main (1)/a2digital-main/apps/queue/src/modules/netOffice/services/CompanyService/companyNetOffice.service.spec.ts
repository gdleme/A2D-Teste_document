import { type INetOfficeService, NetOfficeService } from '@a2digital/netoffice';
import { BadRequestException } from '@nestjs/common';
import type { Job } from 'bullmq';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { CompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/implementations/Companies.repository';
import { CompanyNetOfficeService } from './companyNetOffice.service';

describe('CompanyNetOfficeService', () => {
  let service: CompanyNetOfficeService;
  let netOfficeService: INetOfficeService;
  let companiesRepository: ICompaniesRepository;
  let job: Job;

  beforeEach(() => {
    netOfficeService = {
      getCompanyById: jest.fn(),
      standardizeCNPJ: jest.fn()
    } as unknown as INetOfficeService;

    companiesRepository = new CompaniesRepository(undefined);

    job = {
      data: {},
      log: jest.fn()
    } as unknown as Job;

    service = new CompanyNetOfficeService(netOfficeService, companiesRepository);
  });

  describe('CreateCompany', () => {
    it('should throw BadRequestException if taxid is missing', async () => {
      job.data = { id: 1, companyName: 'Test Company' };

      await expect(service.createCompany(job)).rejects.toThrow(BadRequestException);
      expect(job.log).toHaveBeenCalledWith(
        '[ERROR] ❌ CNPJ não informado no payload (externalId = 1)'
      );
    });

    it('should create a company successfully', async () => {
      job.data = { id: 1, companyName: 'Test Company', taxid: '123456789' };

      netOfficeService.getCompanyById = jest
        .fn()
        .mockResolvedValue({ data_cadastro: '2024-01-01', id: '1' });
      netOfficeService.standardizeCNPJ = jest.fn().mockReturnValue('12345678900');

      companiesRepository.create = jest.fn().mockResolvedValue({
        idNav: 'C1',
        name: 'Test Company',
        document: '12345678900'
      });

      const result = await service.createCompany(job);

      expect(netOfficeService.getCompanyById).toHaveBeenCalledWith('1');
      expect(netOfficeService.standardizeCNPJ).toHaveBeenCalledWith('123456789');
      expect(companiesRepository.create).toHaveBeenCalled();
      expect(job.log).toHaveBeenCalledWith(
        '[SUCCESS] ✅ Empresa criada com sucesso (id = C1, nome = Test Company)'
      );
      expect(result).toEqual({
        idNav: 'C1',
        name: 'Test Company',
        document: '12345678900'
      });
    });
  });

  describe('UpdateCompany', () => {
    it('should create company if not found', async () => {
      job.data = { id: 1, companyName: 'Test Company', taxid: '123456789' };

      netOfficeService.getCompanyById = jest.fn().mockResolvedValue({ id: '1' });
      companiesRepository.findByExternalId = jest.fn().mockResolvedValue(null);

      const spyCreate = jest
        .spyOn(service, 'createCompany')
        .mockResolvedValue({ idNav: 'C1' } as any);

      const result = await service.updateCompany(job);

      expect(companiesRepository.findByExternalId).toHaveBeenCalledWith('1');
      expect(spyCreate).toHaveBeenCalledWith(job);
      expect(result).toEqual({ idNav: 'C1' });
    });

    it('should update company when fields differ', async () => {
      job.data = { id: 1, companyName: 'New Name', taxid: '987654321' };

      const existingCompany = { idNav: 'C1', name: 'Old Name', document: '111111111' };

      netOfficeService.getCompanyById = jest.fn().mockResolvedValue({ id: '1' });
      companiesRepository.findByExternalId = jest.fn().mockResolvedValue(existingCompany);
      netOfficeService.standardizeCNPJ = jest.fn().mockReturnValue('987654321');

      companiesRepository.update = jest.fn().mockResolvedValue({
        ...existingCompany,
        name: 'New Name',
        document: '987654321'
      });

      const result = await service.updateCompany(job);

      expect(companiesRepository.update).toHaveBeenCalledWith('C1', {
        name: 'New Name',
        document: '987654321'
      });
      expect(result.name).toBe('New Name');
      expect(result.document).toBe('987654321');
    });

    it('should return company if no updates are needed', async () => {
      job.data = { id: 1, companyName: 'Same Name', taxid: '111111111' };

      const existingCompany = { idNav: 'C1', name: 'Same Name', document: '111111111' };

      netOfficeService.getCompanyById = jest.fn().mockResolvedValue({ id: '1' });
      companiesRepository.findByExternalId = jest.fn().mockResolvedValue(existingCompany);
      netOfficeService.standardizeCNPJ = jest.fn().mockReturnValue('111111111');
      companiesRepository.update = jest.fn().mockResolvedValue(null);

      const result = await service.updateCompany(job);

      expect(companiesRepository.update).not.toHaveBeenCalled();
      expect(result).toBe(existingCompany);
    });
  });
});
