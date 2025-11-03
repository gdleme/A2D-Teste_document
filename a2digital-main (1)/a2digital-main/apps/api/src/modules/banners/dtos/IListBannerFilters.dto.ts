export interface IFindBannerFiltersDTO {
  title?: string;
  publishedAt?: Date;
  unpublishedAt?: Date;
}

export interface IListBannerFiltersDTO {
  per: number;
  page: number;
  title?: string;
  publishedAt?: Date;
  unpublishedAt?: Date;
}
