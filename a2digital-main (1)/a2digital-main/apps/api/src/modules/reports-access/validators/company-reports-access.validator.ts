import { IsEnum, IsISO8601, IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { LogEvents } from 'database';

export class CompanyReportsAccessQuery {
  @IsOptional()
  @IsString()
  public q?: string;

  @IsNotEmpty()
  @IsString()
  public page: string;

  @IsNotEmpty()
  @IsString()
  public per: string;

  @IsOptional()
  @IsEnum(LogEvents, { message: 'Invalid event type' })
  public event: LogEvents;
}

export class CompanyByIdReportsAccessQuery {
  @IsNotEmpty()
  @IsString()
  public page: string;

  @IsNotEmpty()
  @IsString()
  public per: string;

  @IsNotEmpty()
  public event: 'ORDER' | 'USER';
}

export class CompanyReportsAccessChartQuery {
  @IsOptional()
  @IsISO8601()
  public endAt?: string;

  @IsOptional()
  @IsISO8601()
  public startAt?: string;

  @IsEnum(LogEvents, { message: 'Invalid event type' })
  public event: LogEvents;

  @IsOptional()
  @IsIn(['year', 'month', 'day'], { message: 'Type must be year, month, or day' })
  public type: 'year' | 'month' | 'day';
}
