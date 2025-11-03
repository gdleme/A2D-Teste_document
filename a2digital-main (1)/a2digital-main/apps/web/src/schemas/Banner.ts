export interface Banner {
  id: string;
  title: string;
  alt: string;
  image: {
    id: string;
    name: string;
    url: string;
    type: string;
  };
  permanent: boolean;
  published_at: Date;
  unpublished_at: Date;
  created_at: Date;
  updated_at: Date;
}

export interface IListBanners {
  data: Banner[];
  meta: IListBannersMeta;
  links: IListBannersLinks;
}

export interface IListBannersMeta {
  current_page: number;
  next_page: number | null;
  prev_page: number | null;
  total_count: number;
  total_pages: number;
}

export interface IListBannersLinks {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
  self: string;
}
