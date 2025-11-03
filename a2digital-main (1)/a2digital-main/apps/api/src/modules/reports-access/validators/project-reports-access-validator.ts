import { IsISO8601, IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ProjectReportsAccessQuery {
  @IsOptional()
  @IsString()
  public q?: string;

  @IsNotEmpty()
  @IsString()
  public page: string;

  @IsNotEmpty()
  @IsString()
  public per: string;
}

export class ProjectReportsAccessLog {
  @IsNotEmpty()
  @IsString()
  public page: string;

  @IsNotEmpty()
  @IsString()
  public per: string;
}

export class ProjectReportsAccessChartQuery {
  @IsOptional()
  @IsISO8601()
  public endAt?: string;

  @IsOptional()
  @IsISO8601()
  public startAt?: string;

  @IsOptional()
  @IsIn(['year', 'month', 'day'], { message: 'Type must be year, month, or day' })
  public type: 'year' | 'month' | 'day';
}
