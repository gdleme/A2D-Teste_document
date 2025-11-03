import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { ScopeRepository } from './repositories/implementations/ScopeRepository';

@Module({
  imports: [],
  providers: [
    PrismaService,
    {
      provide: 'IScopeRepository',
      useClass: ScopeRepository
    }
  ],
  exports: ['IScopeRepository']
})
export class ScopeModule {}
