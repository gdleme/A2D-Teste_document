import { Module } from '@nestjs/common';
import { MailModule } from 'mail';
import { ContactController } from './http/contact.controller';
import { ContactService } from './services/contact.service';

@Module({
  imports: [MailModule],
  controllers: [ContactController],
  providers: [ContactService]
})
export class ContactModule {}
