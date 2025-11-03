export interface ICreateCompanyPriceTableDTO {
  companyId: number;
  priceTableId: number;
  expiredAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
