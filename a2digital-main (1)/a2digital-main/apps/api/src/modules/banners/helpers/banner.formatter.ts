import type { SuccessResponse } from 'storage';
import type { IListBannerFiltersDTO } from '../dtos';
import type { Banner } from '../entities';

interface IBannerDTO extends Banner {
  file: SuccessResponse;
}
export class BannerFormatter {
  public handle(banner: IBannerDTO) {
    return {
      id: banner.idNav,
      title: banner.title,
      alt: banner.alt,
      image: {
        id: banner.file.id,
        name: banner.file.fileName,
        url: banner.file.url,
        type: banner.file.fileExtension
      },
      permanent: banner.permanent,
      published_at: banner.publishedAt,
      unpublished_at: banner.unpublishedAt,
      created_at: banner.createdAt,
      updated_at: banner.updatedAt
    };
  }

  public listAll(banners: IBannerDTO[]) {
    return banners.map(this.handle);
  }

  public formatList(banners: IBannerDTO[], totalCount: number, filters: IListBannerFiltersDTO) {
    const TOTAL_PAGES = Math.ceil(totalCount / filters.per);

    const formatEndpoint = (page: number) => `/banners?per=${filters.per}&page=${page}`;

    const formattedLinks = {
      prev: filters.page === 1 ? null : formatEndpoint(filters.page - 1),
      self: formatEndpoint(filters.page),
      next: filters.page === TOTAL_PAGES ? null : formatEndpoint(filters.page + 1),
      first: formatEndpoint(1),
      last: formatEndpoint(TOTAL_PAGES)
    };

    const formattedMeta = {
      current_page: filters.page,
      next_page: filters.page < TOTAL_PAGES ? filters.page + 1 : null,
      prev_page: filters.page > 1 ? filters.page - 1 : null,
      total_pages: TOTAL_PAGES,
      total_count: totalCount
    };

    return {
      data: this.listAll(banners),
      links: formattedLinks,
      meta: formattedMeta
    };
  }
}
