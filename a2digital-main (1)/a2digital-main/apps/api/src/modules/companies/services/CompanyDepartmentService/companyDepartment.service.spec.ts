import { NotFoundException } from '@nestjs/common';
import { FakeUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/fakes/FakeUserDepartments.repository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';

import { CompanyBuilder } from '../../helpers/CompaniesBuilder';
import { CompanyDepartmentBuilder } from '../../helpers/CompanyDepartmentBuilder';
import { FakeCompaniesRepository } from '../../repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeCompanyDepartmentsRepository } from '../../repositories/CompanyDepartmentsRepository/fakes/FakeCompanyDepartments.repository';
import { CompanyDepartmentService } from './companyDepartment.service';

describe('CompanyDepartment', () => {
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeUserDepartmentsRepository: FakeUserDepartmentsRepository;
  let companyDepartmentService: CompanyDepartmentService;
  let fakeCompanyDepartmentsRepository: FakeCompanyDepartmentsRepository;

  beforeEach(() => {
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);

    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);

    fakeUserDepartmentsRepository = new FakeUserDepartmentsRepository();

    fakeCompanyDepartmentsRepository = new FakeCompanyDepartmentsRepository(
      fakeUserDepartmentsRepository
    );

    companyDepartmentService = new CompanyDepartmentService(fakeCompanyDepartmentsRepository);
  });

  describe('findOneCase', () => {
    it('should find a company department by ID', async () => {
      const companyDepartmentData =
        await fakeCompanyDepartmentsRepository.createWithCompanyAndDepartments(
          new CompanyDepartmentBuilder(1).build()
        );

      const companyDepartment = await companyDepartmentService.findOne(companyDepartmentData.idNav);

      expect(companyDepartment).toEqual(companyDepartmentData);
    });

    it('should throw NotFoundException when the company department is not found', async () => {
      await expect(
        companyDepartmentService.findOne('non-existing-company-department-id')
      ).rejects.toThrowError(
        new NotFoundException(
          'Company Department with id = non-existing-company-department-id not found'
        )
      );
    });
  });

  describe('findAllCase', () => {
    it('should find all company departments', async () => {
      const companyData = await fakeCompaniesRepository.create(new CompanyBuilder(1).build());

      const companyDepartmentData = new CompanyDepartmentBuilder(1)
        .setCompany(companyData)
        .setCompanyId(companyData.id)
        .build();

      const companyDepartment =
        await fakeCompanyDepartmentsRepository.createWithCompanyAndDepartments(
          companyDepartmentData
        );

      const companyDepartments = await companyDepartmentService.findAll({});

      expect(companyDepartments).toHaveLength(1);

      expect(companyDepartments[0]).toEqual(companyDepartment);
    });

    it('should return a list of company departments filtered by title', async () => {
      const companyDepartmentData = await fakeCompanyDepartmentsRepository.create(
        new CompanyDepartmentBuilder(1).setTitle('Some Title One').build()
      );

      await fakeCompanyDepartmentsRepository.create(
        new CompanyDepartmentBuilder(1).setTitle('Some Title Two').build()
      );

      const companyDepartments = await companyDepartmentService.findAll({
        title: 'Some Title One'
      });

      expect(companyDepartments).toHaveLength(1);

      expect(companyDepartments[0]).toEqual(companyDepartmentData);
    });

    it('should return a list of company departments filtered by companyId', async () => {
      const companyData = await fakeCompaniesRepository.create(new CompanyBuilder(1).build());

      const companyDepartmentOne =
        await fakeCompanyDepartmentsRepository.createWithCompanyAndDepartments(
          new CompanyDepartmentBuilder(1)
            .setCompany(companyData)
            .setCompanyId(companyData.id)
            .setTitle('Some Title One')
            .build()
        );

      const companyDepartmentTwo =
        await fakeCompanyDepartmentsRepository.createWithCompanyAndDepartments(
          new CompanyDepartmentBuilder(1)
            .setCompany(companyData)
            .setCompanyId(companyData.id)
            .setTitle('Some Title Two')
            .build()
        );

      const companyDepartments = await companyDepartmentService.findAll({
        companyId: companyData.idNav
      });

      expect(companyDepartments).toHaveLength(2);

      expect(companyDepartments).toEqual([companyDepartmentOne, companyDepartmentTwo]);
    });
  });

  describe('delete', () => {
    it('should delete a company department', async () => {
      const companyDepartment =
        await fakeCompanyDepartmentsRepository.createWithCompanyAndDepartments(
          new CompanyDepartmentBuilder(1).build()
        );

      await companyDepartmentService.delete(companyDepartment.idNav);

      const data = await fakeCompanyDepartmentsRepository.findByIdNav(companyDepartment.idNav);

      expect(data).toBeNull();
    });

    it('should throw NotFoundException if company department is not found', async () => {
      await expect(companyDepartmentService.delete('non-existent-department')).rejects.toThrowError(
        new NotFoundException('Company Department with id = non-existent-department not found')
      );
    });
  });
});
