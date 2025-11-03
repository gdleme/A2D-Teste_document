import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import {
  IPaymentMethodsRepositoryToken,
  PaymentMethodsRepository
} from './storage/repositories/PaymentMethodsRepository';

@Module({
  providers: [
    PrismaService,
    {
      provide: IPaymentMethodsRepositoryToken,
      useClass: PaymentMethodsRepository
    }
  ],
  exports: [IPaymentMethodsRepositoryToken]
})
export class PaymentMethodsModule {}
