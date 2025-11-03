import type { City } from 'src/modules/addresses/entities/City.entity';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Service } from 'src/modules/services/entities/Service';
import type { User } from 'src/modules/users/entities/User.entity';
import type { OrderItem } from './OrderItem.entity';

export interface Order {
  id: number;
  idNav: string;
  companyId: number;
  company?: Company;
  userId: number;
  user?: User;
  kitId: number;
  kit?: Service;
  cityId: number;
  city?: City;
  total: number;
  netofficeIntegration: boolean;
  orderItems?: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}
