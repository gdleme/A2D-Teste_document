import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class FindOneParams {
  @IsString()
  @ApiProperty({
    required: true,
    description: 'Id of the resource',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  id: string;
}
