import type { Service } from '../../../services/entities/Service';
import type { ICreateServiceDTO } from '../../dtos';

export interface IServiceRepository {
  createService(data: ICreateServiceDTO): Promise<Service>;
  findById(id: number): Promise<Service | null>;
}
