import { randomUUID } from 'node:crypto';
import { addMinutes } from 'date-fns';
import type { ICreateUserRepositoryDTO, IUpdateUserRepositoryDTO } from 'src/modules/users/dto';
import type { ICreateManyResponse } from 'src/modules/users/dto/IBulkCreateUser.dto';
import type { User } from 'src/modules/users/entities/User.entity';
import type { IUsersRepository } from '../IUsers.repository';

export class FakeUsersRepository implements IUsersRepository {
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
      id: this.users.length + 1,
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

  async findUserByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email && !user.deletedAt) || null;
  }

  async findUserById(userId: string) {
    return this.users.find((user) => user.idNav === userId && !user.deletedAt) || null;
  }

  async findById(id: number): Promise<User | null> {
    return this.users.find((user) => user.id === id && !user.deletedAt) || null;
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

  async findOrCreateA2UserByEmail(email: string, name?: string): Promise<User> {
    const user = await this.findUserByEmail(email);

    if (user) return user;

    const newUser = await this.create({
      name: name || email,
      email,
      type: 'A2',
      role: 'COWORKER',
      companyId: 1
    });

    return newUser;
  }

  public async findByCompanyId(companyId: number): Promise<User[]> {
    return this.users.filter((user) => user.companyId === companyId);
  }

  public async findOrCreateUserByEmail(email: string, name: string): Promise<User> {
    throw new Error('Method not implemented.');
  }
}
