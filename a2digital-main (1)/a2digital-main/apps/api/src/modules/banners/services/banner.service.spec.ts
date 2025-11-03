import { randomUUID } from 'crypto';
import { faker } from '@faker-js/faker';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { type FileData, StorageService, type SuccessResponse } from 'storage';
import type { Banner } from '../entities';
import { BannerBuilder } from '../helpers/BannerBuilder';
import { FakeBannersRepository } from '../repositories/BannersRepository/fakes/FakeBanners.repository';
import { BannerService } from './banner.service';

const file = '' as unknown as Express.Multer.File;
const currentDate = new Date();
const futureDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);

describe('BannerService', () => {
  let bannerData: Banner;
  let fileData: SuccessResponse;
  let bannerService: BannerService;
  let storageService: StorageService;
  let fakeBannersRepository: FakeBannersRepository;

  beforeEach(async () => {
    fakeBannersRepository = new FakeBannersRepository();
    storageService = new StorageService();
    bannerService = new BannerService(fakeBannersRepository, storageService);
    bannerData = await fakeBannersRepository.create(new BannerBuilder(1).build());
    fileData = {
      id: faker.string.uuid(),
      fileName: faker.word.words(1),
      fileExtension: 'png',
      url: faker.internet.url()
    };
  });

  describe('createCase', () => {
    it('should create a banner', async () => {
      const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
      uploadFileMock.mockResolvedValue(fileData);

      const data = await bannerService.create(bannerData, file);

      expect(data).toBeDefined();
      expect(data).toStrictEqual(
        expect.objectContaining({
          file: fileData,
          url: fileData.fileName,
          alt: bannerData.alt,
          title: bannerData.title,
          permanent: bannerData.permanent,
          publishedAt: bannerData.publishedAt,
          unpublishedAt: bannerData.unpublishedAt
        })
      );
    });

    it('should create a permanent banner', async () => {
      const bannerBuilder = new BannerBuilder(1)
        .setPublishedAt(new Date())
        .setPermanent(true)
        .build();

      await fakeBannersRepository.create(bannerBuilder);
      await fakeBannersRepository.create(bannerBuilder);

      const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
      uploadFileMock.mockResolvedValue(fileData);

      const data = await bannerService.create({ ...bannerData, permanent: true }, file);

      expect(data).toBeDefined();
      expect(data).toStrictEqual(
        expect.objectContaining({
          file: fileData,
          permanent: true,
          url: fileData.fileName,
          alt: bannerData.alt,
          title: bannerData.title,
          publishedAt: bannerData.publishedAt,
          unpublishedAt: bannerData.unpublishedAt
        })
      );
    });

    it('should generate an error when the banner limit for the same publication date is exceeded', async () => {
      const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
      uploadFileMock.mockResolvedValue(fileData);

      try {
        await bannerService.create(bannerData, file);
        await bannerService.create(bannerData, file);
        await bannerService.create(bannerData, file);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          'Maximum banner limit exceeded for this publication date.'
        );
      }
    });

    it('should throw error when unable to upload file', async () => {
      const uploadFileMock = jest.spyOn(storageService, 'uploadFile');
      const errorMessage = 'File upload failure';
      uploadFileMock.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await bannerService.create(bannerData, file);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });
  });

  describe('findAllCase', () => {
    it('should be able to list all banners', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const banners = await bannerService.findAll({});

      expect(banners).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            ...bannerData,
            file: {
              id: bannerData.idNav,
              fileName: fileData.fileName,
              fileExtension: fileData.fileExtension,
              url: fileData.url
            }
          })
        ])
      );
    });

    it('should be able to list all banners by title', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const banners = await bannerService.findAll({ title: bannerData.title });

      expect(banners).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            ...bannerData,
            file: {
              id: bannerData.idNav,
              fileName: fileData.fileName,
              fileExtension: fileData.fileExtension,
              url: fileData.url
            }
          })
        ])
      );
    });

    it('should be able to list all banners by publication date', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const publishedAt = new Date();
      publishedAt.setDate(publishedAt.getDate() + 3);

      const banners = await bannerService.findAll({ publishedAt });

      expect(banners).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            ...bannerData,
            file: {
              id: bannerData.idNav,
              fileName: fileData.fileName,
              fileExtension: fileData.fileExtension,
              url: fileData.url
            }
          })
        ])
      );
    });

    it('should be able to list all banners by expiration date', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const unpublishedAt = new Date();
      unpublishedAt.setDate(unpublishedAt.getDate() + 3);

      const banners = await bannerService.findAll({ unpublishedAt });

      expect(banners).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            ...bannerData,
            file: {
              id: bannerData.idNav,
              fileName: fileData.fileName,
              fileExtension: fileData.fileExtension,
              url: fileData.url
            }
          })
        ])
      );
    });
  });

  describe('findOneCase', () => {
    it('should be able to find a banner by id', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const data = await bannerService.findOne(bannerData.idNav);

      expect(data).toBeDefined();
      expect(data).toStrictEqual(expect.objectContaining(bannerData));
      expect(data.file).toStrictEqual(
        expect.objectContaining({
          id: bannerData.idNav,
          fileName: fileData.fileName,
          fileExtension: fileData.fileExtension,
          url: fileData.url
        })
      );
    });

    it("should generate an error if it doesn't find a banner", async () => {
      const INVALID_BANNER_ID = randomUUID();

      try {
        await bannerService.findOne(INVALID_BANNER_ID);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', `Banner with id = ${INVALID_BANNER_ID} not found`);
      }
    });

    it("should throw an error if it doesn't find a file", async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockReturnValue(null);

      try {
        await bannerService.findOne(bannerData.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', `File with id = ${bannerData.url} not found`);
      }
    });
  });

  describe('updateCase', () => {
    it('should update a banner and return the updated banner', async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const bannerUpdateData = {
        id: bannerData.idNav,
        alt: 'any_alt_update',
        publishedAt: new Date(),
        unpublishedAt: new Date()
      };

      const data = await bannerService.update(bannerUpdateData);

      expect(data).toBeDefined();
      expect(data).toStrictEqual(expect.objectContaining(bannerUpdateData));
      expect(data.file).toStrictEqual(
        expect.objectContaining({
          id: bannerData.idNav,
          fileName: fileData.fileName,
          fileExtension: fileData.fileExtension,
          url: fileData.url
        })
      );
    });

    it('should throw an error if you update a non-existent banner', async () => {
      const INVALID_BANNER_ID = randomUUID();

      try {
        await bannerService.update({
          id: INVALID_BANNER_ID,
          alt: 'any_alt_update',
          publishedAt: new Date(),
          unpublishedAt: new Date()
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', `Banner with id = ${INVALID_BANNER_ID} not found`);
      }
    });

    it("should throw an error if it doesn't find a file", async () => {
      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(null);

      try {
        await bannerService.update({
          id: bannerData.idNav,
          alt: 'any_alt_update',
          publishedAt: new Date(),
          unpublishedAt: new Date()
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', `File with id = ${bannerData.url} not found`);
      }
    });
  });

  describe('deleteCase', () => {
    it('should be able to delete a banner', async () => {
      const deleteFileMock = jest.spyOn(storageService, 'deleteFile');
      deleteFileMock.mockResolvedValue(`File ${bannerData.url} deleted successfully.`);

      const data = await bannerService.delete(bannerData.idNav);

      expect(data).toBeUndefined();
    });

    it('should generate an error if the banner is not found', async () => {
      const INVALID_BANNER_ID = randomUUID();

      try {
        await bannerService.delete(INVALID_BANNER_ID);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', `Banner with id = ${INVALID_BANNER_ID} not found`);
      }
    });
  });

  describe('findToDateCase', () => {
    it('should return available banners for the current date', async () => {
      const availableBanner1Data = new BannerBuilder(1)
        .setPublishedAt(currentDate)
        .setUnpublishedAt(futureDate)
        .build();
      const availableBanner2Data = new BannerBuilder(2)
        .setPublishedAt(currentDate)
        .setUnpublishedAt(futureDate)
        .build();

      const [availableBanner1, availableBanner2] = await Promise.all([
        fakeBannersRepository.create(availableBanner1Data),
        fakeBannersRepository.create(availableBanner2Data)
      ]);

      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const banners = await bannerService.findToDate();

      expect(banners).toHaveLength(2);
      expect(banners).toEqual(
        expect.arrayContaining([
          expect.objectContaining(availableBanner1),
          expect.objectContaining(availableBanner2)
        ])
      );
    });

    it('should return permanent banner if no available banners for the current date', async () => {
      const permanentBannerData = new BannerBuilder(2)
        .setPermanent(true)
        .setPublishedAt(currentDate)
        .setUnpublishedAt(futureDate)
        .build();

      const generateTemporaryUrlMock = jest.spyOn(storageService, 'generateTemporaryUrl');
      generateTemporaryUrlMock.mockResolvedValue(fileData.url);
      const getFileNameAndExtensionMock = jest.spyOn(storageService, 'getFileNameAndExtension');
      getFileNameAndExtensionMock.mockReturnValue({
        name: fileData.fileName,
        extension: fileData.fileExtension
      } as FileData);

      const permanentBanner = await fakeBannersRepository.create(permanentBannerData);

      const banners = await bannerService.findToDate();

      expect(banners).toHaveLength(1);
      expect(banners).toEqual(expect.arrayContaining([expect.objectContaining(permanentBanner)]));
    });

    it('should return empty array if no available banners for the current date and no permanent banner', async () => {
      const banners = await bannerService.findToDate();

      expect(banners).toEqual([]);
    });
  });
});
