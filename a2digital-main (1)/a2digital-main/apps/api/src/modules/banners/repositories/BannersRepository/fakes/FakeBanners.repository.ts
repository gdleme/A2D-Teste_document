import { randomUUID } from 'crypto';
import type {
  ICreateBannerDTO,
  IFindBannerFiltersDTO,
  IListBannerFiltersDTO,
  IUpdateBannerDTO
} from 'src/modules/banners/dtos';
import type { Banner } from 'src/modules/banners/entities';
import type { IBannersRepository } from '../IBanners.repository';

export class FakeBannersRepository implements IBannersRepository {
  private banners: Banner[] = [];

  public async create(data: ICreateBannerDTO): Promise<Banner> {
    const banner: Banner = {
      id: this.banners.length + 1,
      idNav: randomUUID(),
      alt: data.alt,
      title: data.title,
      url: data.url,
      permanent: data.permanent,
      publishedAt: data.publishedAt,
      unpublishedAt: data.unpublishedAt,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.banners.push(banner);

    return banner;
  }

  public async update(data: IUpdateBannerDTO): Promise<Banner | null> {
    const findIndex = this.banners.findIndex((item) => item.idNav === data.id);

    if (findIndex < 0) return null;

    this.banners[findIndex] = Object.assign(this.banners[findIndex], data);

    return this.banners[findIndex];
  }

  public async findByIdNav(bannerId: string): Promise<Banner | null> {
    return this.banners.find((item) => item.idNav === bannerId) || null;
  }

  public async findAllBanners(data: IFindBannerFiltersDTO): Promise<Banner[]> {
    let banners: Banner[] = this.banners;

    if (data.title && data.publishedAt) {
      banners = this.banners.filter(
        (item) =>
          item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase()) &&
          item.publishedAt.getTime() <= data.publishedAt.getTime()
      );

      return banners;
    }

    if (data.title && data.unpublishedAt) {
      banners = this.banners.filter(
        (item) =>
          item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase()) &&
          item.unpublishedAt.getTime() <= data.unpublishedAt.getTime()
      );

      return banners;
    }

    if (data.title) {
      banners = this.banners.filter((item) =>
        item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase())
      );

      return banners;
    }

    if (data.publishedAt) {
      banners = this.banners.filter(
        (item) => item.publishedAt.getTime() <= data.publishedAt.getTime()
      );

      return banners;
    }

    if (data.unpublishedAt) {
      banners = this.banners.filter(
        (item) => item.unpublishedAt.getTime() >= data.unpublishedAt.getTime()
      );

      return banners;
    }

    return banners;
  }

  public async listAllBanners(data: IListBannerFiltersDTO): Promise<{
    totalCount: number;
    data: Banner[];
  }> {
    let banners: Banner[] = this.banners;

    if (data.title && data.publishedAt) {
      banners = this.banners.filter(
        (item) =>
          item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase()) &&
          item.publishedAt.getTime() <= data.publishedAt.getTime()
      );

      return {
        totalCount: banners.length,
        data: banners
      };
    }

    if (data.title && data.unpublishedAt) {
      banners = this.banners.filter(
        (item) =>
          item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase()) &&
          item.unpublishedAt.getTime() <= data.unpublishedAt.getTime()
      );

      return {
        totalCount: banners.length,
        data: banners
      };
    }

    if (data.title) {
      banners = this.banners.filter((item) =>
        item.title.toLocaleLowerCase().includes(data.title.toLocaleLowerCase())
      );

      return {
        totalCount: banners.length,
        data: banners
      };
    }

    if (data.publishedAt) {
      banners = this.banners.filter(
        (item) => item.publishedAt.getTime() <= data.publishedAt.getTime()
      );

      return {
        totalCount: banners.length,
        data: banners
      };
    }

    if (data.unpublishedAt) {
      banners = this.banners.filter(
        (item) => item.unpublishedAt.getTime() >= data.unpublishedAt.getTime()
      );

      return {
        totalCount: banners.length,
        data: banners
      };
    }

    return {
      totalCount: banners.length,
      data: banners
    };
  }

  public async findAllBannersByPublicationDate(publishedAt: Date): Promise<Banner[]> {
    return this.banners.filter((item) => item.publishedAt === publishedAt);
  }

  public async delete(bannerId: string): Promise<void> {
    this.banners = this.banners.filter((item) => item.idNav !== bannerId);
  }

  public async findBannerToDate(): Promise<Banner[]> {
    const currentDate = new Date();

    const availableBanners = this.banners.filter((banner) => {
      return (
        banner.publishedAt.getTime() <= currentDate.getTime() &&
        banner.unpublishedAt.getTime() >= currentDate.getTime()
      );
    });

    if (availableBanners.length > 0) {
      return availableBanners;
    }

    const permanentBanners = this.banners.filter((banner) => banner.permanent);

    if (permanentBanners.length > 0) {
      permanentBanners.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

      return [permanentBanners[0]];
    }

    return [];
  }
}
