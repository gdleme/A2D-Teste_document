import type { ServiceItem } from 'src/modules/services/entities/ServiceItem';
import type { Order } from './Order.entity';
import type { OrderItemCost } from './OrderItemCost.entity';

export interface OrderItem {
  id: number;
  idNav: string;
  orderId: number;
  order?: Order;
  serviceItemId: number;
  serviceItem?: ServiceItem;
  total: number;
  cost: number;
  orderItemCosts?: OrderItemCost[];
  createdAt: Date;
  updatedAt: Date;
}
