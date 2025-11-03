import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { UserProjectRole } from 'database';

export class IUpdateUserProjectDTO {
  @IsOptional()
  @IsEnum(UserProjectRole)
  role: UserProjectRole;

  @IsOptional()
  @IsBoolean()
  can_generate_reports: boolean;
}
