import { IsNotEmpty } from 'class-validator';
import { IsBearerToken } from './IsBearerToken.validator';

export class AuthenticateValidator {
  @IsNotEmpty({ message: 'No tokens provided' })
  @IsBearerToken({ message: 'Invalid bearer token' })
  token: string;
}
