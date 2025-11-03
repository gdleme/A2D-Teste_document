import { Inject, Injectable } from '@nestjs/common';
import type { Kit, Prisma } from 'database';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { IFindAllKitDTO } from 'src/modules/kits/dtos/IIFindAllKitDTO';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class KitRepository implements KitRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async createKit(data: Prisma.KitCreateInput): Promise<Kit> {
    return this.prisma.kit.create({
      data
    });
  }

  async findOrCreateByTitle(title: string): Promise<Kit> {
    const kitExists = await this.prisma.kit.findFirst({
      where: {
        title: { contains: title, mode: 'insensitive' }
      }
    });

    if (kitExists) {
      return kitExists;
    }

    return this.prisma.kit.create({ data: { title: title } });
  }

  public async findAll(
    findAllKitDTO: IFindAllKitDTO
  ): Promise<Pick<Kit, 'idNav' | 'title'>[] | []> {
    let where = {} as Record<string, unknown>;

    if (findAllKitDTO.cityId) {
      where = {
        serviceItems: { some: { serviceItemPrices: { some: { cityId: findAllKitDTO.cityId } } } }
      };
    }

    return this.prisma.kit.findMany({
      select: {
        idNav: true,
        title: true
      },
      where
    });
  }

  public async findByKitIdWithServiceItems(
    kitId: string,
    priceTableId: number,
    companyPriceTableId: number,
    city: City
  ): Promise<Kit | null> {
    const currentDate = new Date();
    const priceTableFilter = companyPriceTableId
      ? {
          OR: [
            {
              priceTableId
            },
            {
              priceTable: {
                companyPriceTables: {
                  some: {
                    priceTableId: companyPriceTableId,
                    createdAt: {
                      lt: currentDate
                    },
                    expiredAt: {
                      gte: currentDate
                    }
                  }
                }
              }
            }
          ]
        }
      : {
          priceTableId
        };

    const addressesFilter = {
      OR: [
        {
          cityId: city.id
        },
        {
          stateId: city.stateId
        },
        {
          cityId: null,
          stateId: null
        }
      ]
    };

    return this.prisma.kit.findUnique({
      where: city.id
        ? { idNav: kitId }
        : {
            idNav: kitId,
            serviceItems: {
              some: { serviceItemPrices: { some: { AND: [addressesFilter, priceTableFilter] } } }
            }
          },
      include: {
        serviceItems: {
          include: {
            serviceItemPrices: {
              where: { AND: [addressesFilter, priceTableFilter] }
            },
            serviceItemCosts: {
              where: {
                serviceItemCostPrices: { some: { AND: [addressesFilter, priceTableFilter] } }
              },
              include: {
                serviceItemCostPrices: {
                  where: { AND: [addressesFilter, priceTableFilter] }
                }
              }
            }
          }
        }
      }
    });
  }

  public async findById(kitId: string): Promise<Kit | null> {
    return this.prisma.kit.findUnique({
      where: {
        idNav: kitId
      },
      include: {}
    });
  }
}
