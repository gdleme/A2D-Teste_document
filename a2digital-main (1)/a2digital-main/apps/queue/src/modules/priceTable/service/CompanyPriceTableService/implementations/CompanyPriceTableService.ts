import { Inject, Injectable } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import type { ICompanyPriceTableRepository } from 'src/modules/priceTable/storage/repositories';
import type { ICompanyPriceTableService } from '../interfaces/ICompanyPriceTableService';

@Injectable()
export class CompanyPriceTableService implements ICompanyPriceTableService {
  constructor(
    @Inject('ICompanyPriceTableRepository')
    private readonly companyPriceTableRepository: ICompanyPriceTableRepository,
    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy
  ) {}

  public async expiredCompanyPriceTable() {
    const companyPriceTables = await this.companyPriceTableRepository.findByExpiration();

    companyPriceTables.forEach(async (companyPriceTable) => {
      this.client.emit('companyPriceTableExpired', {
        companyName: companyPriceTable.company?.name,
        companyExternalId: companyPriceTable.company?.externalId,
        expiredAt: companyPriceTable.expiredAt
      });
    });
  }
}
