import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginValidator {
  @IsNotEmpty({ message: 'Email not provided' })
  @IsEmail()
  email: string;
}
