import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SendEmailValidator {
  @IsString()
  @IsNotEmpty({ message: 'name not provided' })
  public name: string;

  @IsEmail()
  @IsString()
  @IsNotEmpty({ message: 'email not provided' })
  public emailFrom: string;

  @IsEmail()
  @IsString()
  @IsNotEmpty({ message: 'email not provided' })
  public emailTo: string;

  @IsString()
  @IsNotEmpty({ message: 'message not provided' })
  public message: string;
}
