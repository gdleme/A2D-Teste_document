export interface ICreateServiceItemPriceDTO {
  serviceItemId: number;
  priceTableId: number;
  cityId?: number;
  stateId?: number;
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}
