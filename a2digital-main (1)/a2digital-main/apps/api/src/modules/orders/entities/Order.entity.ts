import type { City } from 'src/modules/addresses/entities/City.entity';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Kit } from 'src/modules/kits/entities/Kit';
import type { User } from 'src/modules/users/entities/User.entity';

export interface Order {
  id: number;
  idNav: string;
  companyId: number;
  company?: Company;
  userId: number;
  user?: User;
  kitId: number;
  kit?: Kit;
  cityId: number;
  city?: City;
  total: number;
  netofficeIntegration: boolean;
  createdAt: Date;
  updatedAt: Date;
}
