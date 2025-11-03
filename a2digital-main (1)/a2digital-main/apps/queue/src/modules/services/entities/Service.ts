import type { ServiceItem } from './ServiceItem';

export interface Service {
  id: number;
  idNav: string;
  title: string;
  externalId?: string;
  serviceItems?: ServiceItem[];
  createdAt: Date;
  updatedAt: Date;
}
