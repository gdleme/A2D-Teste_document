import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { InstitutionsRepository } from './repositories/implementations/Institutions.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: 'IInstitutionsRepository',
      useClass: InstitutionsRepository
    }
  ],
  exports: ['IInstitutionsRepository']
})
export class InstitutionModule {}
