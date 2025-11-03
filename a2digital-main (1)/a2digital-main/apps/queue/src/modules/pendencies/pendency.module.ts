import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { PendenciesRepository } from './repositories/implementations/pendency.repository';

@Module({
  imports: [],
  providers: [
    PrismaService,
    {
      provide: 'IPendenciesRepository',
      useClass: PendenciesRepository
    }
  ],
  exports: ['IPendenciesRepository']
})
export class PendencyModule {}
