import { IsString, IsUUID } from 'class-validator';

export class KitValidator {
  @IsUUID()
  @IsString({ message: 'cityId not provided' })
  cityId: string;
}
