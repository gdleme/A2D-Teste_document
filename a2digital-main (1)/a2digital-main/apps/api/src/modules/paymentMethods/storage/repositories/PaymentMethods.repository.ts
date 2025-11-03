import { Inject, Injectable } from '@nestjs/common';
import { type PaymentMethod, type Prisma, Roles, UserTypes } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IFindAllPaymentMethodsByFiltersDTO } from '../dtos/IFindAllPaymentMethodsByFilters.dto';
import type { IPaymentMethodsRepository } from './IPaymentMethods.repository';

@Injectable()
export class PaymentMethodsRepository implements IPaymentMethodsRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async findAllByFilters(
    params: IFindAllPaymentMethodsByFiltersDTO
  ): Promise<PaymentMethod[]> {
    const where: Prisma.PaymentMethodWhereInput = {};
    const { page = 1, per = 15, paymentMethodIds = [] } = params;

    if (paymentMethodIds.length) {
      where.idNav = { in: paymentMethodIds };
    } else if (params?.user?.type === UserTypes.CUSTOMER) {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { idNav: params.user.idNav },
        select: { id: true, companyId: true, role: true }
      });

      if (user.role === Roles.ADMIN) {
        where.projects = {
          some: {
            OR: [{ companyId: user.companyId }, { userProjects: { some: { userId: user.id } } }]
          }
        };
      } else {
        where.projects = { some: { userProjects: { some: { userId: user.id } } } };
      }
    }

    return this.prisma.paymentMethod.findMany({ where, take: per, skip: (page - 1) * per });
  }
}
