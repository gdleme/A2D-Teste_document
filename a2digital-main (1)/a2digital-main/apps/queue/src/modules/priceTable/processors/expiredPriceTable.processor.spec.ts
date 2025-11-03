/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { CompanyPriceTableService } from '../service/CompanyPriceTableService/implementations/CompanyPriceTableService';
import { ExpiredPriceTableProcessor } from './ExpiredPriceTableProcessor';

describe('ExpiredPriceTableProcessor', () => {
  let processor: ExpiredPriceTableProcessor;
  const mockCompanyPriceTableService = {
    expiredCompanyPriceTable: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExpiredPriceTableProcessor,
        {
          provide: CompanyPriceTableService,
          useValue: mockCompanyPriceTableService
        }
      ]
    }).compile();

    processor = module.get<ExpiredPriceTableProcessor>(ExpiredPriceTableProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should generate notifications for price tables expiring', async () => {
    const mockJobData = {
      data: {
        title: 'company_price_table_expired'
      }
    } as Job;

    mockCompanyPriceTableService.expiredCompanyPriceTable.mockResolvedValue(void 0);

    await processor.process(mockJobData);

    expect(mockCompanyPriceTableService.expiredCompanyPriceTable).toHaveBeenCalledTimes(1);
  });
});
