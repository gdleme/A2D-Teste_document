import { Transform } from 'class-transformer';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreateUserProject {
  @IsArray()
  userIds: string[];

  @IsString()
  projectId: string;
}

export class CreateDepartmentProject {
  @IsArray()
  public departmentIds: string[];

  @IsString()
  public projectId: string;
}

export class ListProjectDashboardFilters {
  @IsString()
  @IsOptional()
  @Transform(({ value }) => (value ? new Date(value) : null))
  public endAt?: Date;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => (value ? new Date(value) : null))
  public startAt?: Date;

  @IsString()
  @IsOptional()
  public serviceUF?: string;
}
