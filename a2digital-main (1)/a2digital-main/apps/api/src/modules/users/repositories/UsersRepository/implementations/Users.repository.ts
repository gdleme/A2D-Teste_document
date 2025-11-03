import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';

import { LogEvents, UserTypes } from 'database';

import { addMinutes } from 'date-fns';
import type { IListUserReportAccessDTO } from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import type {
  ICreateUserRepositoryDTO,
  IListUserDTO,
  IUpdateUserRepositoryDTO
} from 'src/modules/users/dto';
import type { ICreateManyResponse } from 'src/modules/users/dto/IBulkCreateUser.dto';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUsersRepository } from '../IUsers.repository';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(
    @Inject(PrismaService)
    private prismaService: PrismaService
  ) {}

  async list(data: IListUserDTO): Promise<User[] | []> {
    let where = {};
    let preload = {};
    const { page = 1, per = 15, companyId, include = '', name, userType } = data;

    const skip = (Number(page) - 1) * Number(per);

    const expandArray = include?.split(',').map((item) => item.trim()) || [];

    if (expandArray.includes('userProjects')) {
      preload = {
        userProjects: { select: { project: { select: { idNav: true, title: true } } } }
      };
    }

    if (expandArray.includes('companies')) {
      preload = {
        ...preload,
        company: { select: { idNav: true, name: true } }
      };
    }

    if (name) {
      where = { name: { contains: name, mode: 'insensitive' } };
    }

    if (userType === UserTypes.CUSTOMER) {
      where = {
        OR: [
          { companyId, deletedAt: null },
          { userProjects: { some: { project: { companyId: companyId } } } }
        ]
      };
    }

    return this.prismaService.user.findMany({
      where,
      skip: skip,
      include: preload,
      take: Number(per),
      orderBy: { createdAt: 'desc' }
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
      }
    });
  }

  async createMany(data: ICreateUserRepositoryDTO[]): Promise<ICreateManyResponse> {
    return this.prismaService.user.createMany({ data });
  }

  public async findAll(): Promise<User[]> {
    return this.prismaService.user.findMany();
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.prismaService.user.findFirst({
      where: { email: { contains: email, mode: 'insensitive' } },
      include: { company: true }
    });
  }

  async findUserById(userId: string, include?: Record<string, any>): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: { idNav: userId },
      include: {
        company: { select: { idNav: true, name: true, document: true, externalId: true } },
        ...include,
        _count: {
          select: { logs: { where: { event: LogEvents.LOGIN } } }
        }
      }
    });
  }

  async findUserByIdNumber(userId: number): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: {
        id: userId
      },
      include: {
        company: true,
        userProjects: { select: { id: true, project: true } }
      }
    });
  }

  async update(id: string, data: IUpdateUserRepositoryDTO): Promise<User> {
    return this.prismaService.user.update({ where: { idNav: id }, data });
  }

  async delete(userId: string): Promise<void> {
    await this.prismaService.user.update({
      where: { idNav: userId },
      data: {
        deletedAt: new Date(),
        magicExpiration: new Date(),
        magicHash: Buffer.from(userId).toString('base64'),
        email: `${Buffer.from(userId).toString('base64')}@deleted.user`
      }
    });
  }

  public async findUsersByIds(userIds: string[]): Promise<User[]> {
    return this.prismaService.user.findMany({ where: { idNav: { in: userIds } } });
  }

  public async findUsersByTaskId(taskId: string): Promise<User[]> {
    return this.prismaService.user.findMany({ where: { tasks: { some: { idNav: taskId } } } });
  }

  public async findUsersCount(): Promise<{
    activeCount: number;
    currentMonth: number;
    previousMonth: number;
  }> {
    const currentMonthRange = this.getDateRange(0);
    const previousMonthRange = this.getDateRange(-1);

    const currentMonthCount = await this.prismaService.user.count({
      where: {
        createdAt: { gte: currentMonthRange.start, lte: currentMonthRange.end }
      }
    });

    const previousMonthCount = await this.prismaService.user.count({
      where: {
        createdAt: { gte: previousMonthRange.start, lte: previousMonthRange.end }
      }
    });

    const activeCount = await this.prismaService.user.count({ where: { deletedAt: null } });

    return {
      activeCount: activeCount,
      currentMonth: currentMonthCount,
      previousMonth: previousMonthCount
    };
  }

  public async findTopUserByLoginCount(
    type: UserTypes
  ): Promise<(User & { _count: { logs: number } }) | null> {
    const currentMonth = this.getDateRange();

    const result = await this.prismaService.user.findMany({
      where: {
        type,
        company: {
          name: {
            not: 'PRTE - Tecnologia e Soluções'
          }
        }
      },
      orderBy: {
        logs: {
          _count: 'desc'
        }
      },
      include: {
        company: true,
        logs: {
          where: {
            createdAt: {
              gte: currentMonth.start,
              lte: currentMonth.end
            }
          }
        },
        userDepartments: { include: { companyDepartment: true } },
        _count: {
          select: {
            logs: {
              where: {
                event: LogEvents.LOGIN
              }
            }
          }
        }
      },
      take: 1
    });

    if (result.length > 0) {
      return result[0];
    }

    return null;
  }

  public async listUserReportAccess({
    per = 15,
    page = 1,
    q
  }: IListUserReportAccessDTO): Promise<{ users: User[]; count: number }> {
    const skip = (page - 1) * per;
    let where: Record<string, unknown> = {
      company: {
        name: {
          not: 'PRTE - Tecnologia e Soluções'
        }
      },
      logs: {
        some: {
          event: LogEvents.LOGIN
        }
      }
    };

    if (q) {
      where = {
        ...where,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { email: { contains: q, mode: 'insensitive' } },
          { company: { name: { contains: q, mode: 'insensitive' } } }
        ]
      };
    }

    const count = await this.prismaService.user.count({ where });

    const users = await this.prismaService.user.findMany({
      where,
      include: { company: true, logs: true, _count: { select: { logs: true } } },
      take: Number(per),
      skip: Number(skip),
      orderBy: { updatedAt: 'desc' }
    });

    return { users, count };
  }

  private getDateRange(monthOffset = 0): { start: Date; end: Date } {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 0);

    return { start, end };
  }

  public async hasUserGovernances(userId: number): Promise<boolean> {
    const count = await this.prismaService.userGovernance.count({ where: { userId } });
    return count > 0;
  }

  public async hasUserProjects(userId: number): Promise<boolean> {
    const count = await this.prismaService.userProject.count({ where: { userId } });
    return count > 0;
  }
}
