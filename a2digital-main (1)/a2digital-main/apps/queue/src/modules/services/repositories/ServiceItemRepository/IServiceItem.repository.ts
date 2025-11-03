import type { ICreateServiceItemDTO } from 'src/modules/services/dtos/ICreateServiceItem.dto';
import type { ServiceItem } from 'src/modules/services/entities/ServiceItem';

export interface IServiceItemRepository {
  createServiceItem(data: ICreateServiceItemDTO): Promise<ServiceItem>;
  findByServiceId(serviceId: number): Promise<ServiceItem[]>;
}
