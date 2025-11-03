import { IsOptional, IsString } from 'class-validator';

export class FindAllInstitutionValidator {
  @IsString()
  @IsOptional()
  public page: string;

  @IsString()
  @IsOptional()
  public per: string;

  @IsString()
  @IsOptional()
  public title: string;
}
