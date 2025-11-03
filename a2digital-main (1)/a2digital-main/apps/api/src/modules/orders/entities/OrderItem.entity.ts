import type { ServiceItem } from 'src/modules/kits/entities/ServiceItem';
import type { Order } from './Order.entity';

export interface OrderItem {
  id: number;
  idNav: string;
  orderId: number;
  order?: Order;
  serviceItemId: number;
  serviceItem?: ServiceItem;
  total: number;
  cost: number;
  createdAt: Date;
  updatedAt: Date;
}
