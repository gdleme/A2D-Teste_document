import { randomUUID } from 'crypto';
import type { Banner } from 'src/modules/banners/entities';

export class BannerBuilder {
  private bannerData: Banner;

  constructor(id: number) {
    const now = new Date();

    const publishedAt = new Date();
    const unpublishedAt = new Date();
    publishedAt.setDate(now.getDate() + 3);
    unpublishedAt.setDate(now.getDate() + 4);

    this.bannerData = {
      id: id,
      idNav: randomUUID(),
      title: 'any_title',
      alt: 'any_alt',
      url: 'any_url',
      permanent: false,
      publishedAt: publishedAt,
      unpublishedAt: unpublishedAt,
      createdAt: now,
      updatedAt: now
    };
  }

  setTitle(title: string) {
    this.bannerData.title = title;
    return this;
  }

  setUrl(url: string) {
    this.bannerData.url = url;
    return this;
  }

  setAlt(alt: string) {
    this.bannerData.alt = alt;
    return this;
  }

  setPublishedAt(publishedAt: Date) {
    this.bannerData.publishedAt = publishedAt;
    return this;
  }

  setUnpublishedAt(unpublishedAt: Date) {
    this.bannerData.unpublishedAt = unpublishedAt;
    return this;
  }

  setPermanent(permanent: boolean) {
    this.bannerData.permanent = permanent;
    return this;
  }

  build() {
    return this.bannerData;
  }
}
