export interface ICreateServiceItemCostPriceDTO {
  serviceItemCostsId: number;
  priceTableId: number;
  cityId?: number;
  stateId?: number;
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}
