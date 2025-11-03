import { Module } from '@nestjs/common';
import { MailModule } from 'mail';
import { SendEmailController } from './http/sendEmail.controller';
import { SendEmailService } from './services/sendEmail.service';

@Module({
  imports: [MailModule],
  controllers: [SendEmailController],
  providers: [SendEmailService]
})
export class SendEmailModule {}
