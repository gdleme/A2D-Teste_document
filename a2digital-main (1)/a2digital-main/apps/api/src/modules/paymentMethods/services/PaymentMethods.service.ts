import { Inject, Injectable } from '@nestjs/common';
import {
  type IPaymentMethodsRepository,
  IPaymentMethodsRepositoryToken
} from '../storage/repositories';
import type { IPaymentMethodsService } from './IPaymentMethods.service';

@Injectable()
export class PaymentMethodsService implements IPaymentMethodsService {
  constructor(
    @Inject(IPaymentMethodsRepositoryToken)
    private readonly paymentMethodsRepository: IPaymentMethodsRepository
  ) {}

  public async findAll(
    params: IPaymentMethodsService.Params
  ): Promise<IPaymentMethodsService.Result[]> {
    return this.paymentMethodsRepository.findAllByFilters(params);
  }
}
