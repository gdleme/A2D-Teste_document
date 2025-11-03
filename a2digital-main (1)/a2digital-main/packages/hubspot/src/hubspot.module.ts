import { type DynamicModule, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { HubspotService } from './services/hubspot.service';

@Module({})
export class HubspotModule {
  static register(): DynamicModule {
    return {
      module: HubspotModule,
      imports: [
        ConfigModule.forRoot({
          isGlobal: true
        })
      ],
      providers: [
        {
          provide: ConfigService,
          useClass: ConfigService
        },
        HubspotService
      ],
      exports: [HubspotService]
    };
  }
}
