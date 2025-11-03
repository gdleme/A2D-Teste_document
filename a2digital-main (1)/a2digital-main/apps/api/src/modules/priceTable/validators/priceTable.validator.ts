import { IsDateString, IsOptional, IsString, IsUUID } from 'class-validator';

export class PriceTableValidator {
  @IsOptional()
  @IsUUID('4', { message: 'companyId is not a valid UUID' })
  companyId?: string;

  @IsOptional()
  @IsString({ message: 'expiredAt should be a valid date string' })
  @IsDateString(undefined, { message: 'expiredAt is not a valid date' })
  expiredAt?: string;

  @IsOptional()
  @IsString({ message: 'createdAt should be a valid date string' })
  @IsDateString(undefined, { message: 'createdAt is not a valid date' })
  createdAt?: string;
}
