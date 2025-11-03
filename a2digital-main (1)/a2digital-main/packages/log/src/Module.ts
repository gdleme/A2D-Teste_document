import { Global, Module } from '@nestjs/common';
import { LogService } from './LogService';
import { PrismaService } from './PrismaService';

@Global()
@Module({
  providers: [LogService, PrismaService],
  exports: [LogService, PrismaService]
})
export class LogModule {}
