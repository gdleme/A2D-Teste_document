import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type IPaymentMethodsService, IPaymentMethodsServiceToken } from '../services';

@ApiTags('Metados de pagamento')
@Controller('payment-methods')
export class PaymentMethodsController {
  constructor(
    @Inject(IPaymentMethodsServiceToken)
    private readonly paymentMethodsService: IPaymentMethodsService
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  public async findAll(@Req() req: Request) {
    const paymentMethods = await this.paymentMethodsService.findAll({
      user: req.user,
      page: Number(req.query.page) || 1,
      per: Number(req.query.per) || 15,
      paymentMethodIds: req.query.paymentMethodIds as any
    });

    return paymentMethods.map((item) => ({
      id: item.idNav,
      title: item.title,
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));
  }
}
