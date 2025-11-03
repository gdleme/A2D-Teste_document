import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateReportValidator {
  @ApiProperty({ description: 'Filtros aplicados no relatório' })
  @IsObject()
  filters: object;

  @ApiProperty({ type: [String], description: 'Lista de e-mails para envio' })
  @IsArray()
  @IsEmail({}, { each: true })
  emails: string[];

  @ApiProperty({ description: 'Mensagem do relatório' })
  @IsString()
  message: string;

  @ApiProperty({ type: Object, required: false, description: 'Agendamento do relatório' })
  @IsObject()
  scheduling: object;
}
