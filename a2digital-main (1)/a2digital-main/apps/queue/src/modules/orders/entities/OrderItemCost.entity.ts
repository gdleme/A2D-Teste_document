import type { ServiceItemCost } from 'src/modules/services/entities/ServiceItemCost';
import type { OrderItem } from './OrderItem.entity';

export interface OrderItemCost {
  id: number;
  idNav: string;
  orderItemId: number;
  orderItem?: OrderItem;
  serviceItemCostId: number;
  serviceItemCost?: ServiceItemCost;
  total: number;
  createdAt: Date;
  updatedAt: Date;
}
