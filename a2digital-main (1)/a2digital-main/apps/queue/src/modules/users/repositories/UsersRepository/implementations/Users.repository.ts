import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { Roles, UserTypes } from 'database';
import { addMinutes } from 'date-fns';
import type {
  ICreateUserRepositoryDTO,
  IListUserDTO,
  IUpdateUserRepositoryDTO
} from 'src/modules/users/dto';
import type { ICreateManyResponse } from 'src/modules/users/dto/IBulkCreateUser.dto';
import type { User } from 'src/modules/users/entities/User.entity';
import { orderByToDataMap } from 'src/modules/users/helpers/orderByToDataMap';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUsersRepository } from '../IUsers.repository';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prismaService: PrismaService
  ) {}

  async list(data: IListUserDTO): Promise<User[] | []> {
    const userFilter =
      data.userType !== UserTypes.A2
        ? {
            company: {
              users: {
                some: {
                  idNav: data.userId
                }
              }
            }
          }
        : {};

    return this.prismaService.user.findMany({
      take: Number(data.per),
      include: {
        company: { select: { idNav: true, name: true } },
        userDepartments: {
          select: {
            companyDepartment: {
              select: { idNav: true, title: true, description: true }
            }
          }
        }
      },
      orderBy: orderByToDataMap(data.orderBy),
      skip: (Number(data.page) - 1) * Number(data.per),
      where: {
        deletedAt: null,
        name: { contains: data.name },
        ...userFilter
      }
    });
  }

  async create(data: ICreateUserRepositoryDTO): Promise<User> {
    return this.prismaService.user.create({
      data: {
        name: data.name,
        email: data.email,
        type: data.type,
        role: data.role,
        companyId: data.companyId,
        magicHash: randomUUID(),
        magicExpiration: addMinutes(new Date(), 30)
      },
      include: {
        company: { select: { idNav: true, name: true } }
      }
    });
  }

  async createMany(data: ICreateUserRepositoryDTO[]): Promise<ICreateManyResponse> {
    return this.prismaService.user.createMany({
      data
    });
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.prismaService.user.findFirst({
      where: { email: { mode: 'insensitive', contains: email } }
    });
  }

  async findUserById(userId: string): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: {
        idNav: userId
      },
      include: {
        company: true,
        userDepartments: { select: { id: true, companyDepartment: true } }
      }
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: {
        id
      }
    });
  }

  async update(id: string, data: IUpdateUserRepositoryDTO): Promise<User> {
    return this.prismaService.user.update({
      where: {
        idNav: id
      },
      data,
      include: {
        company: { select: { idNav: true, name: true } },
        userDepartments: { select: { companyDepartment: true } }
      }
    });
  }

  async delete(userId: string): Promise<void> {
    await this.prismaService.user.update({
      where: {
        idNav: userId
      },
      data: {
        type: 'CUSTOMER',
        deletedAt: new Date(),
        magicExpiration: new Date(),
        name: Buffer.from(userId).toString('base64'),
        magicHash: Buffer.from(userId).toString('base64'),
        email: `${Buffer.from(userId).toString('base64')}@deleted.user`
      }
    });
  }

  async findOrCreateA2UserByEmail(email: string, name?: string): Promise<User> {
    const user = await this.findUserByEmail(email);

    if (user) {
      return user;
    }

    let a2 = await this.prismaService.company.findFirst({
      where: { document: '20588260000137' }
    });

    if (!a2) {
      a2 = await this.prismaService.company.create({
        data: {
          externalId: '1',
          document: '20588260000137',
          name: '[1] - A2 S.I. ASSESSORIA EMPRESARIAL LTDA'
        }
      });
    }

    const newUser = await this.create({
      name: name || email,
      email,
      type: 'A2',
      role: 'COWORKER',
      companyId: a2.id
    });

    return newUser;
  }

  public async findByCompanyId(companyId: number): Promise<User[]> {
    return this.prismaService.user.findMany({
      where: {
        companyId,
        type: 'CUSTOMER',
        email: { not: { contains: '@deleted.user' }, mode: 'insensitive' }
      }
    });
  }

  public async findOrCreateUserByEmail(email: string, name: string): Promise<User> {
    const user = await this.findUserByEmail(email);

    if (user) {
      return this.prismaService.user.update({
        where: { id: user.id },
        data: { name, email, role: Roles.OWNER, type: UserTypes.CUSTOMER }
      });
    }

    return this.prismaService.user.create({
      data: { email, name, role: Roles.OWNER, type: UserTypes.CUSTOMER }
    });
  }
}
