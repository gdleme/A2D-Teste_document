import { Module } from '@nestjs/common';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { PaymentMethodsController } from './http/payment-methods.controller';
import { IPaymentMethodsServiceToken, PaymentMethodsService } from './services';
import { IPaymentMethodsRepositoryToken, PaymentMethodsRepository } from './storage/repositories';

@Module({
  imports: [JwtAuthModule],
  controllers: [PaymentMethodsController],
  providers: [
    PrismaService,
    {
      provide: IPaymentMethodsRepositoryToken,
      useClass: PaymentMethodsRepository
    },
    {
      provide: IPaymentMethodsServiceToken,
      useClass: PaymentMethodsService
    }
  ]
})
export class PaymentMethodsModule {}
