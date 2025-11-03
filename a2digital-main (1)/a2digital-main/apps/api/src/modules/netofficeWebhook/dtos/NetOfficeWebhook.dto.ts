import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional } from 'class-validator';
import { NetOfficeWebhookEventEnum } from '../enums/NetOfficeWebhookEvent.enum';
import { NetOfficeWebhookItemEnum } from '../enums/NetOfficeWebhookItem.enum';
import { NetOfficeWebhookMethodEnum } from '../enums/NetOfficeWebhookMethod.enum';

export class NetOfficeWebhookDTO {
  @IsNotEmpty()
  @IsEnum(NetOfficeWebhookEventEnum)
  event: NetOfficeWebhookEventEnum;

  @IsOptional()
  @IsEnum(NetOfficeWebhookMethodEnum)
  method: NetOfficeWebhookMethodEnum;

  @IsOptional()
  @IsObject()
  data: Record<string, unknown>;

  @IsOptional()
  @IsEnum(NetOfficeWebhookItemEnum)
  item?: NetOfficeWebhookItemEnum;
}
