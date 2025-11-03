import { Module } from '@nestjs/common';

import { SintegraWSService } from './sintegraws.service';

@Module({
  imports: [],
  controllers: [],
  providers: [{ provide: 'ISintegraWSService', useClass: SintegraWSService }],
  exports: ['ISintegraWSService']
})
export class SintegraWSModule {}
