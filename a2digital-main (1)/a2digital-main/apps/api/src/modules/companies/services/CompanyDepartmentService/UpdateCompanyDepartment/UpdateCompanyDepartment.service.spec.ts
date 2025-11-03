import { NotFoundException } from '@nestjs/common';
import type { ICompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/ICompanyDepartments.repository';
import { CompanyDepartmentsRepository } from 'src/modules/companies/repositories/CompanyDepartmentsRepository/implementations/CompanyDepartments.repository';
import type { IUserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/IUserDepartments.repository';
import { UserDepartmentsRepository } from 'src/modules/users/repositories/UserDepartmentsRepository/implementations/UserDepartments.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { UsersRepository } from 'src/modules/users/repositories/UsersRepository/implementations/Users.repository';

import type { IUpdateCompanyDepartmentService } from './IUpdateCompanyDepartment.service';
import { UpdateCompanyDepartmentService } from './UpdateCompanyDepartment.service';

describe('UpdateCompanyDepartmentService', () => {
  let usersRepository: IUsersRepository;
  let userDepartmentsRepository: IUserDepartmentsRepository;
  let companyDepartmentsRepository: ICompanyDepartmentsRepository;
  let updateCompanyDepartmentService: IUpdateCompanyDepartmentService;

  beforeEach(() => {
    usersRepository = new UsersRepository(undefined);

    userDepartmentsRepository = new UserDepartmentsRepository(undefined);

    companyDepartmentsRepository = new CompanyDepartmentsRepository(undefined);

    updateCompanyDepartmentService = new UpdateCompanyDepartmentService(
      usersRepository,
      userDepartmentsRepository,
      companyDepartmentsRepository
    );
  });

  it('should throw NotFoundException if Company Department does not exist', async () => {
    const data = {
      id: 'invalid-department-id',
      title: 'Company Department',
      userIds: ['valid-user-id-1', 'valid-user-id-2', 'valid-user-id-3']
    };

    companyDepartmentsRepository.findByIdNav = jest.fn().mockResolvedValue(null);

    await expect(updateCompanyDepartmentService.execute(data)).rejects.toThrow(
      new NotFoundException(`Company Department with id = ${data.id} not found`)
    );

    expect(companyDepartmentsRepository.findByIdNav).toHaveBeenCalledWith('invalid-department-id');
  });

  it('should update a company department when a valid ID for the past', async () => {
    const mockDepartment = {
      id: 'valid-department-id',
      idNav: 'valid-department-id-nav',
      title: 'Old Title',
      companyId: 'valid-company-id',
      description: 'Old description',
      userDepartments: [{ userId: 'existing-user-id', user: { idNav: 'existing-user-id' } }]
    };

    const updatedDepartment = {
      ...mockDepartment,
      title: 'New Title',
      description: 'New description'
    };

    companyDepartmentsRepository.findByIdNav = jest.fn().mockResolvedValue(mockDepartment);

    companyDepartmentsRepository.update = jest.fn().mockResolvedValue(undefined);

    companyDepartmentsRepository.findByIdNav = jest.fn().mockResolvedValue(updatedDepartment);

    userDepartmentsRepository.removeUsersFromDepartment = jest.fn().mockResolvedValue(undefined);

    userDepartmentsRepository.addUsersToDepartment = jest.fn().mockResolvedValue(undefined);

    usersRepository.findUsersByIds = jest.fn().mockResolvedValue([{ id: 'new-user-id' }]);

    const result = await updateCompanyDepartmentService.execute({
      id: 'valid-department-id-nav',
      title: 'New Title',
      description: 'Old description',
      userIds: ['new-user-id']
    });

    expect(companyDepartmentsRepository.findByIdNav).toHaveBeenCalledWith(
      'valid-department-id-nav'
    );

    expect(companyDepartmentsRepository.update).toHaveBeenCalledWith({
      id: 'valid-department-id-nav',
      title: 'New Title',
      companyId: 'valid-company-id',
      description: 'Old description'
    });

    expect(userDepartmentsRepository.removeUsersFromDepartment).toHaveBeenCalledWith(
      'valid-department-id',
      ['existing-user-id']
    );

    expect(userDepartmentsRepository.addUsersToDepartment).toHaveBeenCalledWith([
      { userId: 'new-user-id', companyDepartmentId: 'valid-department-id' }
    ]);

    expect(result).toEqual(updatedDepartment);
  });
});
