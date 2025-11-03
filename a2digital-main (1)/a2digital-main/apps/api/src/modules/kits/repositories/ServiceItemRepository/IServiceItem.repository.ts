import type { ICreateServiceItemDTO } from 'src/modules/kits/dtos/ICreateServiceItem.dto';
import type { ServiceItem } from 'src/modules/kits/entities/ServiceItem';

export interface IServiceItemRepository {
  createServiceItem(data: ICreateServiceItemDTO): Promise<ServiceItem>;
  findByExternalId(externalId: string): Promise<ServiceItem | null>;
  findOrCreateByExternalId(data: ICreateServiceItemDTO): Promise<ServiceItem>;
  findByServiceId(serviceId: number): Promise<ServiceItem[]>;
}
