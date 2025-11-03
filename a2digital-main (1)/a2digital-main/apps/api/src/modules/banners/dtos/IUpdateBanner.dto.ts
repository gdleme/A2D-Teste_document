export interface IUpdateBannerDTO {
  id: string;
  alt: string;
  publishedAt: Date;
  unpublishedAt: Date;
  permanent?: boolean;
}
