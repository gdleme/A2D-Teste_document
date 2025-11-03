import {
  ArrayNotEmpty,
  IsArray,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID
} from 'class-validator';

export class CreateCompanyDepartmentValidator {
  @IsArray({ message: 'titles must be an array' })
  @ArrayNotEmpty({ message: 'titles cannot be empty' })
  @IsNotEmpty({ each: true, message: 'each title must not be empty' })
  public titles: string[];

  @IsArray({ message: 'userIds must be an array' })
  @IsUUID('4', { each: true, message: 'each userId must be a valid UUID' })
  public userIds: string[];
}

export class UpdateCompanyDepartmentValidator {
  @IsNotEmpty({ message: 'title not provided' })
  @IsString()
  public title: string;

  @IsOptional()
  @IsString()
  public description: string;

  @IsArray({ message: 'userIds must be an array' })
  @IsUUID('4', { each: true, message: 'each userId must be a valid UUID' })
  public userIds: string[];
}

export class IdParamCompanyDepartmentValidator {
  @IsUUID()
  @IsString()
  public id: string;
}

export class CompanyShareProjectValidator {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  companyIds: string[];

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  message: string;

  @IsIn(['OWNER', 'VISITOR'])
  role: 'OWNER' | 'VISITOR';
}
