import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import {
  ServiceItemCostPriceRepository,
  ServiceItemCostRepository,
  ServiceItemPriceRepository,
  ServiceItemRepository,
  ServiceRepository
} from './repositories';

@Module({
  imports: [],
  controllers: [],
  providers: [
    PrismaService,
    {
      provide: 'IServiceRepository',
      useClass: ServiceRepository
    },
    {
      provide: 'IServiceItemRepository',
      useClass: ServiceItemRepository
    },
    {
      provide: 'IServiceItemPriceRepository',
      useClass: ServiceItemPriceRepository
    },
    {
      provide: 'IServiceItemCostRepository',
      useClass: ServiceItemCostRepository
    },
    {
      provide: 'IServiceItemCostPriceRepository',
      useClass: ServiceItemCostPriceRepository
    }
  ],
  exports: [
    'IServiceRepository',
    'IServiceItemRepository',
    'IServiceItemPriceRepository',
    'IServiceItemCostRepository',
    'IServiceItemCostPriceRepository'
  ]
})
export class ServiceModule {}
