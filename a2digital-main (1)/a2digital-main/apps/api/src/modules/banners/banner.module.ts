import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageModule, StorageService } from 'storage';
import { BannerFormatter } from './helpers/banner.formatter';
import { BannerController } from './http/banner.controller';
import { BannersRepository } from './repositories/BannersRepository/implementations/Banners.repository';
import { BannerService } from './services/banner.service';

@Module({
  imports: [StorageModule],
  controllers: [BannerController],
  providers: [
    PrismaService,
    BannerService,
    BannerFormatter,
    {
      provide: 'IBannerRepository',
      useClass: BannersRepository
    }
  ],
  exports: [BannerService, 'IBannerRepository']
})
export class BannerModule {}
