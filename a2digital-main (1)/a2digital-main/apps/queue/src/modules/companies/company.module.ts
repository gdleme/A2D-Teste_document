import { Module, forwardRef } from '@nestjs/common';
import { UserModule } from 'src/modules/users/user.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CompaniesRepository } from './repositories/CompaniesRepository/implementations/Companies.repository';

@Module({
  imports: [forwardRef(() => UserModule)],
  providers: [
    PrismaService,
    {
      provide: 'ICompaniesRepository',
      useClass: CompaniesRepository
    }
  ],
  exports: ['ICompaniesRepository']
})
export class CompanyModule {}
