import { Module } from '@nestjs/common';
import { XlsxService } from './services/xlsx.service';

@Module({
  imports: [],
  providers: [XlsxService],
  exports: [XlsxService]
})
export class XlsxModule {}
