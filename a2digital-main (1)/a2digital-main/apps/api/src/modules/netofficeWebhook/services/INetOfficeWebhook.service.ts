import type { NetOfficeWebhookEventEnum } from '../enums/NetOfficeWebhookEvent.enum';
import type { NetOfficeWebhookItemEnum } from '../enums/NetOfficeWebhookItem.enum';
import type { NetOfficeWebhookMethodEnum } from '../enums/NetOfficeWebhookMethod.enum';

export const INetOfficeWebhookServiceToken = Symbol('INetOfficeWebhookService');

export interface INetOfficeWebhookService {
  execute(params: INetOfficeWebhookService.Params): Promise<INetOfficeWebhookService.Result>;
}

export namespace INetOfficeWebhookService {
  export type Params = {
    data: Record<string, unknown>;
    item?: NetOfficeWebhookItemEnum;
    event: NetOfficeWebhookEventEnum;
    method: NetOfficeWebhookMethodEnum;
  };

  export type Result = void;
}
