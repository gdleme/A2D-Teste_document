import type { ServiceItem } from './ServiceItem';

export interface Kit {
  id: number;
  idNav: string;
  title: string;
  externalId?: string;
  serviceItems?: ServiceItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface KitWithItems extends Kit {
  serviceItems: ServiceItem[];
}
