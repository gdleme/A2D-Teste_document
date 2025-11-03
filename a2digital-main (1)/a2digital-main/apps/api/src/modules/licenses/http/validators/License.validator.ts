import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested
} from 'class-validator';

class InstitutionValidator {
  @IsString()
  @IsOptional()
  public id: string;

  @IsString()
  @IsOptional()
  public title: string;
}

export class CreateLicenseValidator {
  @IsString()
  @IsNotEmpty()
  public title: string;

  @IsString()
  @IsNotEmpty()
  public phase: string;

  @ValidateNested()
  @Type(() => InstitutionValidator)
  @IsNotEmpty()
  public institution: InstitutionValidator;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty()
  public daysBeforeNotification: number[];
}

export class UpdateLicenseValidator {
  @IsString()
  @IsOptional()
  public title: string;

  @IsString()
  @IsOptional()
  public phase: string;

  @ValidateNested()
  @Type(() => InstitutionValidator)
  @IsOptional()
  public institution: InstitutionValidator;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  public daysBeforeNotification: number[];
}

export class FindAllLicenseValidator {
  @IsString()
  @IsOptional()
  public page: string;

  @IsString()
  @IsOptional()
  public per: string;

  @IsOptional()
  @IsString()
  public title?: string;
}
