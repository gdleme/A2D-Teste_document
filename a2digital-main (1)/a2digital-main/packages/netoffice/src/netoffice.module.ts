import { Module } from '@nestjs/common';
import { INetOfficeServiceToken } from './netoffice.interface';
import { NetOfficeService } from './netoffice.service';

@Module({
  providers: [
    {
      provide: INetOfficeServiceToken,
      useClass: NetOfficeService
    }
  ],
  exports: [INetOfficeServiceToken]
})
export class NetOfficeModule {}
