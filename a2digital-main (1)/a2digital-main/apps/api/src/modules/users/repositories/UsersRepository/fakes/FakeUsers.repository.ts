import { randomUUID } from 'node:crypto';
import { Inject } from '@nestjs/common';
import type { UserTypes } from 'database';
import { addMinutes } from 'date-fns';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IListUserReportAccessDTO } from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import type { ICreateUserRepositoryDTO, IUpdateUserRepositoryDTO } from 'src/modules/users/dto';
import type { ICreateManyResponse } from 'src/modules/users/dto/IBulkCreateUser.dto';
import type { User } from 'src/modules/users/entities/User.entity';
import type { IUsersRepository } from '../IUsers.repository';

export class FakeUsersRepository implements IUsersRepository {
  constructor(@Inject('ICompaniesRepository') private companiesRepository: ICompaniesRepository) {}
  public async hasUserProjects(_id: number): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  public async hasUserGovernances(_id: number): Promise<boolean> {
    throw new Error('Method not implemented.');
  }

  public users: User[] = [];

  async list(): Promise<User[] | []> {
    return this.users;
  }

  async create(data: ICreateUserRepositoryDTO): Promise<User> {
    const user = {
      id: this.users.length + 1,
      idNav: randomUUID(),
      name: data.name,
      email: data.email,
      type: data.type,
      role: data.role,
      companyId: data.companyId,
      magicExpiration: addMinutes(new Date(), 30),
      magicHash: randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null
    };

    this.users.push(user);
    return user;
  }

  async createMany(data: ICreateUserRepositoryDTO[]): Promise<ICreateManyResponse> {
    data.map((user) => {
      this.users.push({
        id: this.users.length + 1,
        idNav: randomUUID(),
        name: user.name,
        email: user.email,
        type: user.type,
        role: user.role,
        companyId: user.companyId,
        magicExpiration: addMinutes(new Date(), 30),
        magicHash: randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null
      });
    });

    return { count: data.length };
  }

  async createWithCompanyAndDepartments(
    data: Partial<User> & ICreateUserRepositoryDTO
  ): Promise<User> {
    const user = {
      id: data.id ?? this.users.length + 1,
      idNav: randomUUID(),
      name: data.name,
      email: data.email,
      type: data.type,
      role: data.role,
      companyId: data.companyId,
      company: data.company,
      userDepartments: data.userDepartments,
      magicExpiration: addMinutes(new Date(), 30),
      magicHash: randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null
    };

    this.users.push(user);
    return user;
  }

  public async createWithProjects(data: Partial<User>): Promise<any> {
    const user = {
      id: data.id,
      idNav: data.idNav,
      name: data.name,
      email: data.email,
      type: data.type,
      role: data.role,
      companyId: data.companyId,
      company: data.company,
      userProjects: data.userProjects,
      magicExpiration: addMinutes(new Date(), 30),
      magicHash: randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null
    };

    this.users.push(user);
    return user;
  }

  public async findAll(): Promise<User[]> {
    return this.users;
  }

  async findUserByEmail(email: string): Promise<User | null> {
    const user = this.users.find((user) => user.email === email && !user.deletedAt) || null;

    if (!user) {
      return null;
    }

    const company = await this.companiesRepository.findById(user.companyId);

    return Object.assign(user, { company });
  }

  async findUserById(userId: string) {
    const user = this.users.find((user) => user.idNav === userId && !user.deletedAt) || null;

    if (!user) {
      return null;
    }

    const company = await this.companiesRepository.findById(user.companyId);

    return Object.assign(user, { company });
  }

  async findUserByIdNumber(userId: number) {
    return this.users.find((user) => user.id === userId && !user.deletedAt) || null;
  }

  async update(userId: string, data: IUpdateUserRepositoryDTO): Promise<User> {
    const findIndex = this.users.findIndex((findUser) => findUser.idNav === userId);

    if (findIndex < 0) return null;

    this.users[findIndex] = Object.assign(this.users[findIndex], data);

    return this.users[findIndex];
  }

  async delete(userId: string): Promise<void> {
    const index = this.users.findIndex((user) => user.idNav === userId);

    const user = await this.findUserById(userId);

    this.users[index] = {
      ...user,
      type: 'CUSTOMER',
      deletedAt: new Date(),
      magicExpiration: new Date(),
      name: Buffer.from(userId).toString('base64'),
      magicHash: Buffer.from(userId).toString('base64'),
      email: `${Buffer.from(userId).toString('base64')}@deleted.user`
    };
  }

  public async findUsersByIds(userIds: string[]): Promise<User[]> {
    return this.users.filter((user) => userIds.includes(user.idNav));
  }

  public async findUserByInternalId(userId: number) {
    return this.users.find((user) => user.id === userId && !user.deletedAt) || null;
  }

  public async findUsersByTaskId(taskId: string): Promise<User[]> {
    return this.users.filter((user) => user.idNav !== taskId && !user.deletedAt) || null;
  }

  public async findUsersCount(): Promise<{
    activeCount: number;
    currentMonth: number;
    previousMonth: number;
  }> {
    throw new Error('Method not implemented.');
  }

  public async findTopUserByLoginCount(
    _type: UserTypes
  ): Promise<(User & { _count: { logs: number } }) | null> {
    throw new Error('Method not implemented.');
  }

  public async listUserReportAccess(
    _data: IListUserReportAccessDTO
  ): Promise<{ users: User[]; count: number }> {
    throw new Error('Method not implemented.');
  }
}
