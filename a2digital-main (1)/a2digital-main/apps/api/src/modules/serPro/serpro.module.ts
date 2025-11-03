import { Module } from '@nestjs/common';
import { SerProService } from './serpro.service';

@Module({
  imports: [],
  controllers: [],
  providers: [
    {
      provide: 'SerProService',
      useClass: SerProService
    }
  ],
  exports: [
    {
      provide: 'SerProService',
      useClass: SerProService
    }
  ]
})
export class SerProModule {}
