import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString
} from 'class-validator';
import { Roles, UserProjectRole } from 'database';

export class CreateUserValidator {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ required: true, description: 'Full name of the user', example: 'John Doe' })
  name: string;

  @IsEmail()
  @ApiProperty({
    required: true,
    description: 'Valid email address of the user',
    example: 'john.doe@example.com'
  })
  email: string;

  @IsNotEmpty()
  @IsEnum(Roles)
  @ApiProperty({
    required: true,
    enum: Roles,
    description: 'Role assigned to the user',
    example: Roles.ADMIN
  })
  role: Roles;

  @IsOptional()
  @IsEnum(UserProjectRole)
  @ApiProperty({
    required: false,
    enum: UserProjectRole,
    description: 'Role of the user within a project context',
    example: UserProjectRole.ADMIN
  })
  projectRole: UserProjectRole;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    required: false,
    type: [String],
    description: 'List of project IDs associated with the user',
    example: ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001']
  })
  projectIds: string[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    required: false,
    description: 'Company ID the user belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  companyId: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({
    required: false,
    description: 'Indicates whether the user can share governance',
    example: true
  })
  shareGovernance: boolean;
}

export class UpdateUserValidator {
  @IsNotEmpty()
  @IsString()
  @IsOptional()
  @ApiProperty({
    required: false,
    description: 'Full name of the user',
    example: 'Jane Doe'
  })
  name: string;

  @IsEmail()
  @IsOptional()
  @ApiProperty({
    required: false,
    description: 'Email address of the user',
    example: 'jane.doe@example.com'
  })
  email: string;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    required: false,
    description:
      'List of projects associated with the user, each containing a UUID and a project role',
    example: [
      {
        projectId: '550e8400-e29b-41d4-a716-446655440000',
        projectRole: UserProjectRole.ADMIN
      },
      {
        projectId: '550e8400-e29b-41d4-a716-446655440001',
        projectRole: UserProjectRole.OWNER
      },
      {
        projectId: '550e8400-e29b-41d4-a716-446655440002',
        projectRole: UserProjectRole.VISITOR
      }
    ]
  })
  projects: { projectId: string; projectRole: UserProjectRole }[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    required: false,
    description: 'UUID of the company the user belongs to',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  companyId: string;

  @IsEnum(Roles)
  @ApiProperty({
    required: true,
    enum: Roles,
    description: 'Role assigned to the user',
    example: Roles.ADMIN
  })
  role: Roles;
}
