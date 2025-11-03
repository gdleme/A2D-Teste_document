import { ArrayNotEmpty, IsArray, IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { StateRegistrationStatus } from 'database';

import { ESortTypes } from '../enums/SortTypes.enum';

export class CreateGovernance {
  @IsString({ message: 'Cnpj not provided' })
  cnpj: string;

  @IsString({ message: 'NetOffice client id not provided' })
  net_office_client_id: string;
}

export class UpdateGovernance {
  @IsString({ message: 'NetOffice client id not provided' })
  public net_office_client_id: string;

  @IsBoolean()
  @IsOptional()
  is_active?: boolean;

  @IsBoolean()
  @IsOptional()
  is_active_state_registration?: boolean;

  @IsBoolean()
  @IsOptional()
  is_active_municipal_registration?: boolean;

  @IsOptional()
  @IsArray({ message: 'Notification recipients must be an array' })
  @ArrayNotEmpty({ message: 'Notification recipients cannot be empty' })
  @IsString({ each: true, message: 'Each recipient must be a valid string' })
  notificationRecipients?: string[];
}

export class ListAllGovernancesWithHistoryStateRegistration {
  @IsOptional()
  @IsString()
  public search?: string;

  @IsOptional()
  public sort_by?: string;

  @IsOptional()
  @IsString()
  public company_id?: string;

  @IsOptional()
  @IsEnum(ESortTypes)
  public sort_order?: ESortTypes;

  @IsOptional()
  @IsEnum(StateRegistrationStatus)
  public status?: StateRegistrationStatus;
}

export class ListByGovernanceIdHistoryMunicipalRegistrationValidator {
  @IsOptional()
  @IsString()
  public search?: string;

  @IsOptional()
  public sort_by?: string;

  @IsOptional()
  @IsEnum(ESortTypes)
  public order_by?: ESortTypes;
}
