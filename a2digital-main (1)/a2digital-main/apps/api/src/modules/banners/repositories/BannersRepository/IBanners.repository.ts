import type {
  ICreateBannerDTO,
  IFindBannerFiltersDTO,
  IListBannerFiltersDTO,
  IUpdateBannerDTO
} from 'src/modules/banners/dtos';
import type { Banner } from 'src/modules/banners/entities';

export interface IBannersRepository {
  create: (data: ICreateBannerDTO) => Promise<Banner>;
  update: (data: IUpdateBannerDTO) => Promise<Banner | null>;
  delete: (bannerId: string) => Promise<void>;
  findByIdNav: (bannerId: string) => Promise<Banner | null>;
  findAllBanners: (data: IFindBannerFiltersDTO) => Promise<Banner[]>;
  listAllBanners(data: IListBannerFiltersDTO): Promise<{
    totalCount: number;
    data: Banner[];
  }>;
  findBannerToDate(): Promise<Banner[]>;
}
