import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ContactValidator {
  @IsString()
  @IsNotEmpty({ message: 'name not provided' })
  public name: string;

  @IsEmail()
  @IsString()
  @IsNotEmpty({ message: 'email not provided' })
  public email: string;

  @IsString()
  @IsNotEmpty({ message: 'message not provided' })
  public message: string;
}
