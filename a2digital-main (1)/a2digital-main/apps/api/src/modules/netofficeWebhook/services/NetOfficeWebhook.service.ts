import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { Inject, Injectable } from '@nestjs/common';
import type { INetOfficeWebhookService } from './INetOfficeWebhook.service';

@Injectable()
export class NetOfficeWebhookService implements INetOfficeWebhookService {
  constructor(
    @Inject(INetOfficeServiceToken) private readonly netOfficeService: INetOfficeService
  ) {}

  public async execute(
    params: INetOfficeWebhookService.Params
  ): Promise<INetOfficeWebhookService.Result> {
    return this.netOfficeService.processWebhook(params);
  }
}
