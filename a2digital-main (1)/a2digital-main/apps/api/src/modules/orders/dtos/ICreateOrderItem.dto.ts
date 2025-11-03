export interface ICreateOrderItemDTO {
  orderId: number;
  serviceItemId: number;
  total: number;
  cost: number;
  orderItemCosts: {
    serviceItemCostId: number;
    total: number;
  }[];
}
