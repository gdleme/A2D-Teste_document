import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { RequirementsRepository } from './repositories/implementations/requirement.repository';

@Module({
  imports: [],
  providers: [
    PrismaService,
    {
      provide: 'IRequirementsRepository',
      useClass: RequirementsRepository
    }
  ],
  exports: ['IRequirementsRepository']
})
export class RequirementModule {}
