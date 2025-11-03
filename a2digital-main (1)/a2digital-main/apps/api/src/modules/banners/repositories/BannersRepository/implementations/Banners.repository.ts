import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from 'database';

import type {
  ICreateBannerDTO,
  IFindBannerFiltersDTO,
  IListBannerFiltersDTO,
  IUpdateBannerDTO
} from 'src/modules/banners/dtos';

import type { Banner } from 'src/modules/banners/entities';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IBannersRepository } from '../IBanners.repository';

@Injectable()
export class BannersRepository implements IBannersRepository {
  constructor(@Inject(PrismaService) private readonly repository: PrismaService) {}

  public async create(data: ICreateBannerDTO): Promise<Banner> {
    return this.repository.banner.create({ data });
  }

  public async findByIdNav(bannerId: string): Promise<Banner> {
    return this.repository.banner.findUnique({ where: { idNav: bannerId } });
  }

  public async findAllBanners(data: IFindBannerFiltersDTO): Promise<Banner[]> {
    const query: Prisma.BannerFindManyArgs = {
      where: {
        publishedAt: { lt: data.publishedAt },
        unpublishedAt: { gte: data.unpublishedAt },
        title: { contains: data.title, mode: 'insensitive' }
      }
    };

    const banners = await this.repository.banner.findMany(query);

    return banners;
  }

  public async listAllBanners(data: IListBannerFiltersDTO): Promise<{
    totalCount: number;
    data: Banner[];
  }> {
    const skip = data.per * (data.page - 1);

    const titleFilter = data.title
      ? {
          title: { contains: data.title }
        }
      : {};

    const publishedAtFilter = data.publishedAt
      ? {
          publishedAt: {
            lt: data.publishedAt
          }
        }
      : {};

    const unpublishedAtFilter = data.unpublishedAt
      ? {
          unpublishedAt: {
            gte: data.unpublishedAt
          }
        }
      : {};

    const query: Prisma.BannerFindManyArgs = {
      skip,
      take: data.per,
      orderBy: {
        createdAt: 'desc'
      },
      where: {
        ...titleFilter,
        ...publishedAtFilter,
        ...unpublishedAtFilter
      }
    };

    const [banners, count] = await this.repository.$transaction([
      this.repository.banner.findMany(query),
      this.repository.banner.count({ where: query.where })
    ]);

    return {
      totalCount: count,
      data: banners
    };
  }

  public async update(data: IUpdateBannerDTO): Promise<Banner> {
    return this.repository.banner.update({
      where: { idNav: data.id },
      data: {
        alt: data.alt,
        publishedAt: data.publishedAt,
        unpublishedAt: data.unpublishedAt
      }
    });
  }

  public async delete(bannerId: string): Promise<void> {
    await this.repository.banner.delete({ where: { idNav: bannerId } });
  }

  public async findBannerToDate(): Promise<Banner[]> {
    const currentDate = new Date();

    const availableBanners = await this.repository.banner.findMany({
      where: {
        publishedAt: { lte: currentDate },
        unpublishedAt: { gte: currentDate }
      },
      take: 2
    });

    if (availableBanners.length > 0) {
      return availableBanners;
    }

    return this.repository.banner.findMany({
      where: {
        permanent: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 1
    });
  }
}
