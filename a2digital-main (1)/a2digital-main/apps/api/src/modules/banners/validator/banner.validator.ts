import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateBannerValidator {
  @IsString()
  @IsNotEmpty()
  public title: string;

  @IsUrl()
  @IsOptional()
  public alt: string;

  @IsDateString()
  @IsNotEmpty()
  public publishedAt: Date;

  @IsNotEmpty()
  @IsString()
  public permanent: string;

  @IsDateString()
  @IsNotEmpty()
  public unpublishedAt: Date;
}

export class ListBannerValidator {
  @IsOptional()
  @IsString()
  public title: string;

  @IsOptional()
  @IsDateString()
  public publishedAt: Date;

  @IsOptional()
  @IsDateString()
  public unpublishedAt: Date;

  @IsOptional()
  public per: number;

  @IsOptional()
  public page: number;
}

export class UpdateBannerValidator {
  @IsOptional()
  @IsDateString()
  public publishedAt: Date;

  @IsOptional()
  @IsDateString()
  public unpublishedAt: Date;

  @IsOptional()
  @IsUrl()
  public alt: string;
}
