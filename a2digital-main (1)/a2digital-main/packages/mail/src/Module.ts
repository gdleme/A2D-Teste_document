import { Module } from '@nestjs/common';
import { MailService } from './MailService';

@Module({
  imports: [],
  controllers: [],
  providers: [MailService],
  exports: [MailService]
})
export class MailModule {}
