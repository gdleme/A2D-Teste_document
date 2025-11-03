import type { Prisma } from 'database';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { IFindAllKitDTO } from '../../dtos/IIFindAllKitDTO';
import type { Kit } from '../../entities/Kit';

export interface IKitRepository {
  createKit(data: Prisma.KitCreateInput): Promise<Kit>;
  findOrCreateByTitle(title: string): Promise<Kit>;
  findAll(findAllKitDTO?: IFindAllKitDTO): Promise<Pick<Kit, 'idNav' | 'title'>[] | []>;
  findByKitIdWithServiceItems(
    serviceId: string,
    priceTableId: number,
    companyPriceTableId: number,
    city: City
  ): Promise<Kit | null>;
  findById(serviceId: string): Promise<Kit | null>;
}
