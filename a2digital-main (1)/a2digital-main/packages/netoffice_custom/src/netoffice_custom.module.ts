import { Module } from '@nestjs/common';
import { NetOfficeCustomService } from './netoffice_custom.service';

@Module({
  imports: [],
  controllers: [],
  providers: [NetOfficeCustomService],
  exports: [NetOfficeCustomService]
})
export class NetOfficeCustomModule {}
