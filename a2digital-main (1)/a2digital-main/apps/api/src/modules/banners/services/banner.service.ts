import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { StorageService } from 'storage';
import type { SuccessResponse } from 'storage';
import type { ICreateBannerDTO, IListBannerFiltersDTO, IUpdateBannerDTO } from '../dtos';
import type { IBannersRepository } from '../repositories/BannersRepository/IBanners.repository';

@Injectable()
export class BannerService {
  private readonly containerName = 'marketing';
  constructor(
    @Inject('IBannerRepository') private bannersRepository: IBannersRepository,
    @Inject(StorageService) private readonly storageService: StorageService
  ) {}

  public async create(data: Omit<ICreateBannerDTO, 'url'>, uploadFile: Express.Multer.File) {
    const banners = await this.bannersRepository.findAllBanners({});

    const sameDateBanners = banners.filter(
      (banner) => banner.publishedAt.getTime() === new Date(data.publishedAt).getTime()
    );

    if (sameDateBanners.length >= 2) {
      throw new BadRequestException('Maximum banner limit exceeded for this publication date.');
    }

    const file = await this.storageService.uploadFile(uploadFile, this.containerName);

    if (!file) {
      throw new BadRequestException('Unable to upload the file.');
    }

    if (data.permanent) {
      const permanentBanners = banners.filter((banner) => banner.permanent);

      if (permanentBanners.length >= 2) {
        const oldestPermanentBanner = permanentBanners.reduce(
          (oldest, banner) => (banner.publishedAt < oldest.publishedAt ? banner : oldest),
          permanentBanners[0]
        );

        await this.bannersRepository.update({
          ...oldestPermanentBanner,
          id: oldestPermanentBanner.idNav,
          permanent: false
        });
      }
    }

    const banner = await this.bannersRepository.create({
      ...data,
      url: file.fileName
    });

    return { ...banner, file };
  }

  public async findAll(data: IListBannerFiltersDTO) {
    const banners = [];

    const allBanners = await this.bannersRepository.listAllBanners(data);

    try {
      for await (const banner of allBanners.data) {
        const temporaryUrl = await this.storageService.generateTemporaryUrl(
          banner.url,
          this.containerName
        );
        const fileData = this.storageService.getFileNameAndExtension(banner.url);
        const file: SuccessResponse = {
          id: banner.idNav,
          fileName: fileData.name,
          url: temporaryUrl,
          fileExtension: fileData.extension
        };

        banners.push({ ...banner, file });
      }
    } catch {
      banners.push();
    }

    return {
      totalCount: allBanners.totalCount,
      banners
    };
  }

  public async findOne(bannerId: string) {
    const banner = await this.bannersRepository.findByIdNav(bannerId);

    if (!banner) {
      throw new NotFoundException(`Banner with id = ${bannerId} not found`);
    }

    const temporaryUrl = await this.storageService.generateTemporaryUrl(
      banner.url,
      this.containerName
    );

    if (!temporaryUrl) {
      throw new NotFoundException(`File with id = ${banner.url} not found`);
    }

    const fileData = this.storageService.getFileNameAndExtension(banner.url);

    const file: SuccessResponse = {
      id: banner.idNav,
      fileName: fileData.name,
      url: temporaryUrl,
      fileExtension: fileData.extension
    };

    return { ...banner, file };
  }

  public async update(data: IUpdateBannerDTO) {
    const bannerExists = await this.bannersRepository.findByIdNav(data.id);

    if (!bannerExists) {
      throw new NotFoundException(`Banner with id = ${data.id} not found`);
    }

    const [banner, temporaryUrl] = await Promise.all([
      this.bannersRepository.update(data),
      this.storageService.generateTemporaryUrl(bannerExists.url, this.containerName)
    ]);

    if (!temporaryUrl) {
      throw new NotFoundException(`File with id = ${banner.url} not found`);
    }

    const fileData = this.storageService.getFileNameAndExtension(banner.url);
    const file: SuccessResponse = {
      id: banner.idNav,
      fileName: fileData.name,
      url: temporaryUrl,
      fileExtension: fileData.extension
    };

    return { ...banner, file };
  }

  public async delete(id: string) {
    const banner = await this.bannersRepository.findByIdNav(id);

    if (!banner) {
      throw new NotFoundException(`Banner with id = ${id} not found`);
    }

    await Promise.all([
      this.bannersRepository.delete(id),
      this.storageService.deleteFile(banner.url, this.containerName)
    ]);
  }

  public async findToDate() {
    const banners = [];
    const allBanners = await this.bannersRepository.findBannerToDate();

    if (allBanners.length === 0) {
      return banners;
    }

    try {
      for await (const banner of allBanners) {
        const temporaryUrl = await this.storageService.generateTemporaryUrl(
          banner.url,
          this.containerName
        );
        const fileData = this.storageService.getFileNameAndExtension(banner.url);
        const file: SuccessResponse = {
          id: banner.idNav,
          fileName: fileData.name,
          url: temporaryUrl,
          fileExtension: fileData.extension
        };

        banners.push({ ...banner, file });
      }
    } catch {
      banners.push();
    }

    return banners;
  }
}
