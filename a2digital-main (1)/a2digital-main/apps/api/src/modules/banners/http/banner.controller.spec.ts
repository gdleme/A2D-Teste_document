import { randomUUID } from 'crypto';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageService, type SuccessResponse } from 'storage';
import * as request from 'supertest';
import type { Banner } from '../entities';

jest.mock('../../../../../../packages/storage/src/storage.service.ts');

const fileData: SuccessResponse = {
  id: '1',
  fileName: 'any_image',
  fileExtension: 'png',
  url: 'any_url'
};
const file = Buffer.from('fileContents');
const mockStorageService = {
  getBlobClient: jest.fn(),
  uploadFile: jest.fn(),
  getFile: jest.fn(),
  deleteFile: jest.fn(),
  generateTemporaryUrl: jest.fn(),
  getFileNameAndExtension: jest.fn()
};
const createBannerData = {
  title: 'any_new_banner',
  alt: 'http://example.com',
  publishedAt: new Date(),
  unpublishedAt: new Date(),
  permanent: false
};
const now = new Date();

describe('BannerController', () => {
  let token: string;
  let userData: User;
  let bannerData: Banner;
  let companyData: Company;
  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;
  let publishedAt: Date;
  let unpublishedAt: Date;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    })
      .overrideProvider(StorageService)
      .useValue(mockStorageService)
      .compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);
    app = appModule.createNestApplication();

    companyData = await prismaService.company.create({
      data: {
        name: 'any_name_banner',
        document: 'any_document_banner',
        externalId: 'any_external_id_banner'
      }
    });
    publishedAt = new Date();
    unpublishedAt = new Date();
    publishedAt.setDate(now.getDate() + 3);
    unpublishedAt.setDate(now.getDate() + 4);

    bannerData = await prismaService.banner.create({
      data: {
        title: 'any_title_banner',
        alt: 'any_alt_banner',
        url: 'any_url_banner',
        permanent: false,
        publishedAt: publishedAt,
        unpublishedAt: unpublishedAt
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: 'any_name_banner',
        email: 'any_email_banner',
        type: UserTypes.CUSTOMER,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.banner.deleteMany({ where: { id: bannerData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  beforeEach(() => {
    mockStorageService.getBlobClient.mockResolvedValue({});
    mockStorageService.uploadFile.mockResolvedValue(fileData);
    mockStorageService.getFile.mockResolvedValue(new ReadableStream());
    mockStorageService.generateTemporaryUrl.mockResolvedValue(fileData.url);
    mockStorageService.deleteFile.mockResolvedValue('File deleted successfully.');
    mockStorageService.getFileNameAndExtension.mockReturnValue({
      name: fileData.fileName,
      extension: fileData.fileExtension
    });
  });

  describe('createCase', () => {
    it('should be able to create a new banner', async () => {
      const response = await request(app.getHttpServer())
        .post('/banners')
        .set('Authorization', token)
        .attach('file', file, 'example.png')
        .field('title', createBannerData.title)
        .field('alt', createBannerData.alt)
        .field('permanent', createBannerData.permanent)
        .field('publishedAt', createBannerData.publishedAt.toISOString())
        .field('unpublishedAt', createBannerData.unpublishedAt.toISOString());

      await prismaService.banner.delete({
        where: { idNav: response.body.id }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          title: createBannerData.title,
          alt: createBannerData.alt,
          permanent: createBannerData.permanent,
          image: {
            id: fileData.id,
            name: fileData.fileName,
            type: fileData.fileExtension,
            url: fileData.url
          },
          published_at: createBannerData.publishedAt.toISOString(),
          unpublished_at: createBannerData.unpublishedAt.toISOString()
        })
      );
    });

    it('should be able to create a new banner permanet', async () => {
      const response = await request(app.getHttpServer())
        .post('/banners')
        .set('Authorization', token)
        .attach('file', file, 'example.png')
        .field('title', createBannerData.title)
        .field('alt', createBannerData.alt)
        .field('permanent', true)
        .field('publishedAt', createBannerData.publishedAt.toISOString())
        .field('unpublishedAt', createBannerData.unpublishedAt.toISOString());

      await prismaService.banner.delete({
        where: { idNav: response.body.id }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          title: createBannerData.title,
          alt: createBannerData.alt,
          permanent: true,
          image: {
            id: fileData.id,
            name: fileData.fileName,
            type: fileData.fileExtension,
            url: fileData.url
          },
          published_at: createBannerData.publishedAt.toISOString(),
          unpublished_at: createBannerData.unpublishedAt.toISOString()
        })
      );
    });

    it('should not be able to register more than two banners with the same publication date', async () => {
      const publishedAt = new Date();
      const data = {
        publishedAt,
        url: fileData.id,
        permanent: false,
        alt: createBannerData.alt,
        title: createBannerData.title,
        unpublishedAt: createBannerData.unpublishedAt
      };

      const banners = await Promise.all([
        prismaService.banner.create({ data }),
        prismaService.banner.create({ data })
      ]);

      const response = await request(app.getHttpServer())
        .post('/banners')
        .set('Authorization', token)
        .attach('file', file, 'example.png')
        .field('title', data.title)
        .field('alt', data.alt)
        .field('permanent', data.permanent)
        .field('publishedAt', data.publishedAt.toISOString())
        .field('unpublishedAt', data.unpublishedAt.toISOString());

      await prismaService.banner.deleteMany({
        where: {
          idNav: { in: [banners[0].idNav, banners[1].idNav] }
        }
      });

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toEqual({
        message: 'Maximum banner limit exceeded for this publication date.',
        error: 'Bad Request',
        statusCode: 400
      });
    });

    it('should return error when uploading a file', async () => {
      mockStorageService.uploadFile.mockResolvedValue(null);

      const response = await request(app.getHttpServer())
        .post('/banners')
        .set('Authorization', token)
        .attach('file', file, 'example.png')
        .field('title', createBannerData.title)
        .field('alt', createBannerData.alt)
        .field('permanent', createBannerData.permanent)
        .field('publishedAt', createBannerData.publishedAt.toISOString())
        .field('unpublishedAt', createBannerData.unpublishedAt.toISOString());

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body).toEqual({
        message: 'Unable to upload the file.',
        error: 'Bad Request',
        statusCode: 400
      });
    });
  });

  describe('findAllCase', () => {
    it('should be possible to list all banners', async () => {
      const response = await request(app.getHttpServer())
        .get('/banners')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: bannerData.idNav,
            title: bannerData.title,
            alt: bannerData.alt,
            image: expect.objectContaining({
              id: bannerData.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: bannerData.publishedAt.toISOString(),
            unpublished_at: bannerData.unpublishedAt.toISOString()
          })
        ])
      );
    });

    it('should be possible to list all banners by title', async () => {
      const response = await request(app.getHttpServer())
        .get('/banners')
        .set('Authorization', token)
        .query({ title: 'any_title_banner' });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: bannerData.idNav,
            title: 'any_title_banner',
            alt: bannerData.alt,
            image: expect.objectContaining({
              id: bannerData.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: bannerData.publishedAt.toISOString(),
            unpublished_at: bannerData.unpublishedAt.toISOString()
          })
        ])
      );
    });

    it('should be possible to list all banners by publishedAt', async () => {
      publishedAt.setDate(publishedAt.getDate() + 1);
      const response = await request(app.getHttpServer())
        .get('/banners')
        .set('Authorization', token)
        .query({ publishedAt });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: bannerData.idNav,
            title: bannerData.title,
            alt: bannerData.alt,
            image: expect.objectContaining({
              id: bannerData.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: bannerData.publishedAt.toISOString(),
            unpublished_at: bannerData.unpublishedAt.toISOString()
          })
        ])
      );
    });

    it('should be possible to list all banners by unpublishedAt', async () => {
      const response = await request(app.getHttpServer())
        .get('/banners')
        .set('Authorization', token)
        .query({ unpublishedAt });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: bannerData.idNav,
            title: bannerData.title,
            alt: bannerData.alt,
            image: expect.objectContaining({
              id: bannerData.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: bannerData.publishedAt.toISOString(),
            unpublished_at: bannerData.unpublishedAt.toISOString()
          })
        ])
      );
    });
  });

  describe('findOneCase', () => {
    it('should be able to find a banner by id', async () => {
      const response = await request(app.getHttpServer())
        .get('/banners/' + bannerData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: bannerData.idNav,
          title: bannerData.title,
          alt: bannerData.alt,
          permanent: false,
          image: expect.objectContaining({
            id: bannerData.idNav,
            name: fileData.fileName,
            type: fileData.fileExtension,
            url: fileData.url
          }),
          published_at: bannerData.publishedAt.toISOString(),
          unpublished_at: bannerData.unpublishedAt.toISOString()
        })
      );
    });

    it('should generate an error when the banner is not found', async () => {
      const INVALID_BANNER_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .get('/banners/' + INVALID_BANNER_ID)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        error: 'Not Found',
        message: `Banner with id = ${INVALID_BANNER_ID} not found`,
        statusCode: 404
      });
    });

    it('should generate an error when the file is not found', async () => {
      mockStorageService.generateTemporaryUrl.mockResolvedValue(null);

      const response = await request(app.getHttpServer())
        .get('/banners/' + bannerData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        error: 'Not Found',
        message: `File with id = ${bannerData.url} not found`,
        statusCode: 404
      });
    });
  });

  describe('updateCase', () => {
    it('should update a banner and return the updated banner', async () => {
      const banner = {
        alt: 'https://update-exemple.com.br',
        publishedAt: new Date(),
        unpublishedAt: new Date()
      };

      const response = await request(app.getHttpServer())
        .put('/banners/' + bannerData.idNav)
        .set('Authorization', token)
        .send(banner);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: bannerData.idNav,
          title: bannerData.title,
          alt: banner.alt,
          permanent: false,
          image: expect.objectContaining({
            id: bannerData.idNav,
            name: fileData.fileName,
            type: fileData.fileExtension,
            url: fileData.url
          }),
          published_at: banner.publishedAt.toISOString(),
          unpublished_at: banner.unpublishedAt.toISOString()
        })
      );
    });

    it('should throw an error if you update a non-existent banner', async () => {
      const INVALID_BANNER_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .put('/banners/' + INVALID_BANNER_ID)
        .set('Authorization', token)
        .send({});

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        message: `Banner with id = ${INVALID_BANNER_ID} not found`,
        error: 'Not Found',
        statusCode: 404
      });
    });

    it('should generate an error when the file is not found when updating a banner', async () => {
      mockStorageService.generateTemporaryUrl.mockResolvedValue(null);

      const banner = {
        alt: 'https://update-exemple.com.br',
        publishedAt: new Date(),
        unpublishedAt: new Date()
      };

      const response = await request(app.getHttpServer())
        .put('/banners/' + bannerData.idNav)
        .set('Authorization', token)
        .send(banner);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        message: `File with id = ${bannerData.url} not found`,
        error: 'Not Found',
        statusCode: 404
      });
    });
  });

  describe('deleteCase', () => {
    it('should delete the banner by id', async () => {
      const response = await request(app.getHttpServer())
        .delete('/banners/' + bannerData.idNav)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
    });

    it('should generate an error if the banner is not found', async () => {
      const INVALID_BANNER_ID = randomUUID();

      const response = await request(app.getHttpServer())
        .delete('/banners/' + INVALID_BANNER_ID)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body).toEqual({
        message: `Banner with id = ${INVALID_BANNER_ID} not found`,
        error: 'Not Found',
        statusCode: 404
      });
    });
  });

  describe('findBannersToDateCase', () => {
    it('should return available banners for the current date', async () => {
      const [availableBanner1, availableBanner2] = await Promise.all([
        prismaService.banner.create({
          data: {
            title: 'available_one_title_banner',
            alt: 'available_one_alt_banner',
            url: 'available_one_url_banner',
            permanent: false,
            publishedAt: now,
            unpublishedAt: unpublishedAt
          }
        }),
        prismaService.banner.create({
          data: {
            title: 'available_two_title_banner',
            alt: 'available_two_alt_banner',
            url: 'available_two_url_banner',
            permanent: false,
            publishedAt: now,
            unpublishedAt: unpublishedAt
          }
        })
      ]);

      const response = await request(app.getHttpServer())
        .get('/banners/available')
        .set('Authorization', token);

      await prismaService.banner.deleteMany({
        where: { id: { in: [availableBanner1.id, availableBanner2.id] } }
      });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: availableBanner1.idNav,
            title: availableBanner1.title,
            alt: availableBanner1.alt,
            image: expect.objectContaining({
              id: availableBanner1.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: availableBanner1.publishedAt.toISOString(),
            unpublished_at: availableBanner1.unpublishedAt.toISOString()
          }),
          expect.objectContaining({
            id: availableBanner2.idNav,
            title: availableBanner2.title,
            alt: availableBanner2.alt,
            image: expect.objectContaining({
              id: availableBanner2.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: false,
            published_at: availableBanner2.publishedAt.toISOString(),
            unpublished_at: availableBanner2.unpublishedAt.toISOString()
          })
        ])
      );
    });

    it('should return permanent banner if no available banners for the current date', async () => {
      const permanentBanner = await prismaService.banner.create({
        data: {
          title: 'permanent_title_banner',
          alt: 'permanent_alt_banner',
          url: 'permanent_url_banner',
          permanent: true,
          publishedAt: now,
          unpublishedAt: unpublishedAt
        }
      });

      const response = await request(app.getHttpServer())
        .get('/banners/available')
        .set('Authorization', token);

      await prismaService.banner.deleteMany({ where: { id: permanentBanner.id } });

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: permanentBanner.idNav,
            title: permanentBanner.title,
            alt: permanentBanner.alt,
            image: expect.objectContaining({
              id: permanentBanner.idNav,
              name: fileData.fileName,
              type: fileData.fileExtension,
              url: fileData.url
            }),
            permanent: true,
            published_at: permanentBanner.publishedAt.toISOString(),
            unpublished_at: permanentBanner.unpublishedAt.toISOString()
          })
        ])
      );
    });

    it('should return empty array if no available banners for the current date and no permanent banner', async () => {
      const response = await request(app.getHttpServer())
        .get('/banners/available')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toEqual([]);
    });
  });
});
