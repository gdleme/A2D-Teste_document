import { NotFoundException } from '@nestjs/common';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import { CompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/implementations/Companies.repository';

import type { IUserDepartmentsRepository } from '../../../../users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import { UserDepartmentsRepository } from '../../../../users/repositories/UserDepartmentsRepository/implementations/UserDepartments.repository';
import type { IUsersRepository } from '../../../../users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from '../../../../users/repositories/UsersRepository/implementations/Users.repository';
import type { ICompanyDepartmentsRepository } from '../../../repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import { CompanyDepartmentsRepository } from '../../../repositories/CompanyDepartmentsRepository/implementations/CompanyDepartments.repository';
import { CreateCompanyDepartmentService } from './CompanyDepartment.service';
import type { ICreateCompanyDepartmentService } from './ICompanyDepartment.service';

describe('CreateCompanyDepartmentService', () => {
  let usersRepository: IUsersRepository;
  let companiesRepository: ICompaniesRepository;
  let userDepartmentsRepository: IUserDepartmentsRepository;
  let companyDepartmentsRepository: ICompanyDepartmentsRepository;
  let createCompanyDepartmentService: ICreateCompanyDepartmentService;

  beforeEach(() => {
    usersRepository = new UsersRepository(undefined);

    companiesRepository = new CompaniesRepository(undefined);

    userDepartmentsRepository = new UserDepartmentsRepository(undefined);

    companyDepartmentsRepository = new CompanyDepartmentsRepository(undefined);

    createCompanyDepartmentService = new CreateCompanyDepartmentService(
      usersRepository,
      companiesRepository,
      userDepartmentsRepository,
      companyDepartmentsRepository
    );
  });

  it('should throw NotFoundException if user does not exist', async () => {
    const data = {
      userId: 'invalid-user-id',
      titles: ['title-01'],
      userIds: ['invalid-user-id-1']
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue(null);

    await expect(createCompanyDepartmentService.execute(data)).rejects.toThrow(
      new NotFoundException(`User with id = ${data.userId} not found`)
    );

    expect(usersRepository.findUserById).toHaveBeenCalledWith('invalid-user-id');
  });

  it('should throw NotFoundException if company does not exist', async () => {
    const data = {
      titles: ['title-01'],
      userId: 'valid-user-id',
      userIds: ['invalid-user-id-1'],
      companyId: 'invalid-company-id'
    };

    usersRepository.findUserById = jest.fn().mockResolvedValue({ type: 'A2' });

    companiesRepository.findByIdNav = jest.fn().mockResolvedValue(null);

    await expect(createCompanyDepartmentService.execute(data)).rejects.toThrow(
      new NotFoundException(`Company with id = ${data.companyId} not found`)
    );

    expect(companiesRepository.findByIdNav).toHaveBeenCalledWith('invalid-company-id');
  });

  it('should create company departments and assign users to them', async () => {
    const mockUser = { id: 'valid-user-id-1', company: { id: 'valid-company-id' } };
    const mockDepartment = { id: 'valid-department-id', title: 'HR' };
    const mockUserToAssign = { id: 'valid-user-id-2' };

    usersRepository.findUserById = jest.fn().mockResolvedValueOnce(mockUser);

    usersRepository.findUsersByIds = jest.fn().mockResolvedValue([mockUserToAssign]);

    companyDepartmentsRepository.findOrCreateByTitle = jest.fn().mockResolvedValue(mockDepartment);

    userDepartmentsRepository.addUsersToDepartment = jest.fn().mockResolvedValue(undefined);

    const result = await createCompanyDepartmentService.execute({
      userId: 'valid-user-id',
      userIds: ['valid-user-id-2'],
      titles: ['HR']
    });

    expect(companyDepartmentsRepository.findOrCreateByTitle).toHaveBeenCalledWith(
      'valid-company-id',
      'HR'
    );

    expect(userDepartmentsRepository.addUsersToDepartment).toHaveBeenCalledWith([
      { userId: 'valid-user-id-2', companyDepartmentId: 'valid-department-id' }
    ]);

    expect(result).toEqual([mockDepartment]);
  });

  it('should create company departments when a valid companyId is provided', async () => {
    const mockUser = { id: 'valid-user-id', type: 'A2' };
    const mockCompany = { id: 'valid-company-id' };
    const mockDepartment = { id: 'valid-department-id', title: 'HR' };
    const mockUserToAssign = { id: 'valid-user-id-2' };

    usersRepository.findUserById = jest.fn().mockResolvedValue(mockUser);

    companiesRepository.findByIdNav = jest.fn().mockResolvedValue(mockCompany);

    usersRepository.findUsersByIds = jest.fn().mockResolvedValue([mockUserToAssign]);

    companyDepartmentsRepository.findOrCreateByTitle = jest.fn().mockResolvedValue(mockDepartment);

    userDepartmentsRepository.addUsersToDepartment = jest.fn().mockResolvedValue(undefined);

    const result = await createCompanyDepartmentService.execute({
      userId: 'valid-user-id',
      userIds: ['valid-user-id-2'],
      titles: ['HR'],
      companyId: 'valid-company-id'
    });

    expect(usersRepository.findUserById).toHaveBeenCalledWith('valid-user-id');

    expect(companiesRepository.findByIdNav).toHaveBeenCalledWith('valid-company-id');

    expect(companyDepartmentsRepository.findOrCreateByTitle).toHaveBeenCalledWith(
      'valid-company-id',
      'HR'
    );

    expect(userDepartmentsRepository.addUsersToDepartment).toHaveBeenCalledWith([
      { userId: 'valid-user-id-2', companyDepartmentId: 'valid-department-id' }
    ]);

    expect(result).toEqual([mockDepartment]);
  });
});
