import { Module, forwardRef } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { XlsxModule } from 'src/shared/xlsx/xlsx.module';
import { AddressesModule } from '../addresses/addresses.module';
import { CompanyModule } from '../companies/company.module';
import { KitModule } from '../kits/kit.module';
import { UserModule } from '../users/user.module';
import { PriceTableFormatter } from './helpers/PriceTableFormatter';
import { PriceTableController } from './http/priceTable.controller';
import { CompanyPriceTableRepository } from './repositories/CompanyPriceTableRepository/implementations/CompanyPriceTable.repository';
import { PriceTableRepository } from './repositories/PriceTableRepository/implementations/PriceTable.repository';
import { PriceTableService } from './services/PriceTableService/priceTable.service';

@Module({
  imports: [UserModule, XlsxModule, forwardRef(() => KitModule), AddressesModule, CompanyModule],
  controllers: [PriceTableController],
  providers: [
    PrismaService,
    PriceTableService,
    PriceTableFormatter,
    {
      provide: 'IPriceTableRepository',
      useClass: PriceTableRepository
    },
    {
      provide: 'ICompanyPriceTableRepository',
      useClass: CompanyPriceTableRepository
    }
  ],
  exports: ['IPriceTableRepository', 'ICompanyPriceTableRepository']
})
export class PriceTableModule {}
