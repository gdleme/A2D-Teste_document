import type { City } from '../../../../addresses/entities/City.entity';
import type { ICreateKitDTO } from '../../../dtos/ICreateKit.dto';
import type { Kit } from '../../../entities/Kit';
import type { IServiceItemCostPriceRepository } from '../../ServiceItemCostPriceRepository/IServiceItemCostPrice.repository';
import type { IServiceItemCostRepository } from '../../ServiceItemCostRepository/IServiceItemCost.repository';
import type { IServiceItemPriceRepository } from '../../ServiceItemPriceRepository/IServiceItemPrice.repository';
import type { IServiceItemRepository } from '../../ServiceItemRepository';
import type { IKitRepository } from '../IKit.repository';

export class FakeKitRepository implements IKitRepository {
  constructor(
    private readonly serviceItemRepository: IServiceItemRepository,
    private readonly serviceItemPriceRepository: IServiceItemPriceRepository,
    private readonly serviceItemCostRepository: IServiceItemCostRepository,
    private readonly serviceItemCostPriceRepository: IServiceItemCostPriceRepository
  ) {}

  private kits: Kit[] = [];

  public async createKit(data: ICreateKitDTO): Promise<Kit> {
    const id = Math.floor(Math.random() * 20);
    const currentDate = new Date();

    const kit = {
      id: id,
      idNav: id.toString(),
      title: data.title,
      createdAt: data.createdAt || currentDate,
      updatedAt: data.updatedAt || currentDate
    };
    this.kits.push(kit);

    return kit;
  }

  public async findOrCreateByTitle(title: string): Promise<Kit> {
    const kitDataExists = this.kits.find(
      (item) => item.title.toLocaleLowerCase() === title.toLocaleLowerCase()
    );

    if (kitDataExists) {
      return kitDataExists;
    }

    const kit = this.createKit({
      title: title,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    return kit;
  }

  public async findAll(): Promise<Pick<Kit, 'idNav' | 'title'>[] | []> {
    const kits = this.kits.map((kit) => ({
      idNav: kit.idNav,
      title: kit.title
    }));

    return kits;
  }

  public async findByKitIdWithServiceItems(
    kitId: string,
    priceTableId: number,
    companyPriceTableId: number,
    city: City
  ): Promise<Kit | null> {
    const kitExists = this.kits.find((item) => item.idNav === kitId);

    if (!kitExists) {
      return null;
    }

    const serviceItems = await this.serviceItemRepository.findByServiceId(kitExists.id);

    if (serviceItems && serviceItems.length !== 0) {
      for (let i = 0; i < serviceItems.length; i++) {
        const serviceItem = serviceItems[i];

        const serviceItemPrices = await this.serviceItemPriceRepository.findByFilters(
          serviceItem.id,
          priceTableId,
          city.id
        );
        const serviceItemCosts = await this.serviceItemCostRepository.findByServiceItemId(
          serviceItem.id
        );

        if (serviceItemCosts && serviceItemCosts.length !== 0) {
          for (let i = 0; i < serviceItemCosts.length; i++) {
            const serviceItemCost = serviceItemCosts[i];

            const serviceItemCostPrices = await this.serviceItemCostPriceRepository.findByFilters(
              serviceItemCost.id,
              priceTableId,
              city.id
            );

            serviceItemCosts[i] = Object.assign({ ...serviceItemCost }, { serviceItemCostPrices });
          }
        }

        serviceItems[i] = Object.assign(
          { ...serviceItem },
          { serviceItemPrices, serviceItemCosts }
        );
      }
    }

    return Object.assign({ ...kitExists }, { serviceItems });
  }

  public async findById(kitId: string): Promise<Kit | null> {
    const kitExists = this.kits.find((item) => item.idNav === kitId);

    if (!kitExists) {
      return null;
    }

    const serviceItems = await this.serviceItemRepository.findByServiceId(kitExists.id);

    return Object.assign({ ...kitExists }, { serviceItems });
  }
}
