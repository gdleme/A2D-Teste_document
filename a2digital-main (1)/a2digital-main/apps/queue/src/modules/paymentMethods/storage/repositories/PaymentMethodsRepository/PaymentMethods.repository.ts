import { Inject, Injectable } from '@nestjs/common';
import type { PaymentMethod } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IPaymentMethodsRepository } from './IPaymentMethods.repository';

@Injectable()
export class PaymentMethodsRepository implements IPaymentMethodsRepository {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  public async findByTitle(title: string): Promise<PaymentMethod> {
    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { title }
    });

    if (paymentMethod) return paymentMethod;

    return this.prisma.paymentMethod.create({ data: { title } });
  }
}
