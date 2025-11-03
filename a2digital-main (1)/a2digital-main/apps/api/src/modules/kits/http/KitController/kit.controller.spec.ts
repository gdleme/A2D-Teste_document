/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { Test, type TestingModule } from '@nestjs/testing';
import { type Area, Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import type { State } from 'src/modules/addresses/entities/State.entity';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { CompanyPriceTable } from 'src/modules/priceTable/entities/CompanyPriceTable.entity';
import type { PriceTable } from 'src/modules/priceTable/entities/PriceTable.entity';
import { ProjectNetOfficeJob } from 'src/modules/projects/jobs/projectNetOffice.job';
import { TicketNetOfficeJob } from 'src/modules/tasks/jobs/ticketNetOffice.job';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import * as request from 'supertest';
import type { ICreateOtherKitDTO, ITotalValuesKitPricesDTO } from '../../dtos';
import type { Kit } from '../../entities/Kit';
import type { ServiceItem } from '../../entities/ServiceItem';
import type { ServiceItemCost } from '../../entities/ServiceItemCost';
import type { ServiceItemCostPrice } from '../../entities/ServiceItemCostPrice';
import type { ServiceItemPrice } from '../../entities/ServiceItemPrice';

jest.mock('@flipt-io/flipt', () => ({
  FliptApiClient: jest.fn().mockImplementation(() => ({
    evaluation: {
      variant: jest.fn().mockResolvedValue({
        match: true,
        variantKey: 'access-allowed',
        segmentKeys: ['enable-new-order'],
        reason: 'MATCH_EVALUATION_REASON',
        variantAttachment: '',
        requestId: faker.string.uuid(),
        requestDurationMillis: 9.15662,
        timestamp: new Date().toDateString(),
        flagKey: 'new-order'
      })
    }
  }))
}));

describe('KitController', () => {
  const currentDate = new Date();
  const futureDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);
  const projectCreated = {
    response: 'ok',
    id: '1'
  };
  const ticketCreated = {
    // eslint-disable-next-line camelcase
    id_ticket: '1',
    protocolo: '123',
    resposta: 'Sucesso'
  };
  let token: string;
  let userData: User;
  let companyData: Company;
  let kitData: Kit;
  let areaData: Area;
  let serviceItemData: ServiceItem;
  let serviceItemPriceData: ServiceItemPrice;
  let serviceItemCostData: ServiceItemCost;
  let serviceItemCostPriceData: ServiceItemCostPrice;
  let priceTableData: PriceTable;
  let companyPriceTableData: CompanyPriceTable;
  let countryData: Country;
  let stateData: State;
  let cityData: City;
  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;
  let projectNetOfficeJob: ProjectNetOfficeJob;
  let ticketNetOfficeJob: TicketNetOfficeJob;
  let notificationService: ClientProxy;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
      providers: [
        {
          provide: 'NOTIFICATIONS_SERVICE',
          useValue: {
            emit: jest.fn()
          }
        },
        {
          provide: ProjectNetOfficeJob,
          useValue: {
            AddProject: jest.fn()
          }
        },
        {
          provide: TicketNetOfficeJob,
          useValue: {
            AddTicket: jest.fn()
          }
        }
      ]
    }).compile();

    projectNetOfficeJob = appModule.get<ProjectNetOfficeJob>(ProjectNetOfficeJob);
    ticketNetOfficeJob = appModule.get<TicketNetOfficeJob>(TicketNetOfficeJob);
    notificationService = appModule.get('NOTIFICATIONS_SERVICE');
    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);

    app = appModule.createNestApplication();

    jest.spyOn(projectNetOfficeJob, 'AddProject').mockResolvedValue(projectCreated);
    jest.spyOn(ticketNetOfficeJob, 'AddTicket').mockResolvedValue(ticketCreated);
    jest.spyOn(notificationService, 'emit').mockImplementation(() => null);

    companyData = await prismaService.company.create({
      data: {
        name: faker.company.name(),
        document: faker.string.uuid(),
        externalId: faker.string.uuid()
      }
    });

    userData = await prismaService.user.create({
      data: {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        type: UserTypes.A2,
        role: Roles.COWORKER,
        companyId: companyData.id
      }
    });

    kitData = await prismaService.kit.create({
      data: {
        title: faker.commerce.product()
      }
    });

    areaData = await prismaService.area.create({
      data: {
        title: faker.word.sample()
      }
    });

    serviceItemData = await prismaService.serviceItem.create({
      data: {
        title: faker.commerce.productName(),
        externalId: faker.string.uuid(),
        areaId: areaData.id
      }
    });

    countryData = await prismaService.country.create({
      data: {
        name: faker.word.sample()
      }
    });

    stateData = await prismaService.state.create({
      data: {
        name: faker.word.sample(),
        countryId: countryData.id
      }
    });

    cityData = await prismaService.city.create({
      data: {
        name: faker.word.sample(),
        stateId: stateData.id
      }
    });

    priceTableData = await prismaService.priceTable.create({
      data: {
        title: companyData.name
      }
    });

    companyPriceTableData = await prismaService.companyPriceTable.create({
      data: {
        companyId: companyData.id,
        priceTableId: priceTableData.id,
        expiredAt: futureDate
      }
    });

    serviceItemPriceData = await prismaService.serviceItemPrice.create({
      data: {
        price: faker.number.int(100),
        cityId: cityData.id,
        stateId: stateData.id,
        serviceItemId: serviceItemData.id,
        priceTableId: priceTableData.id
      }
    });

    serviceItemCostData = await prismaService.serviceItemCost.create({
      data: {
        title: faker.word.verb(),
        externalId: faker.string.uuid(),
        serviceItemId: serviceItemData.id
      }
    });

    serviceItemCostPriceData = await prismaService.serviceItemCostPrice.create({
      data: {
        serviceItemCostsId: serviceItemCostData.id,
        priceTableId: priceTableData.id,
        price: faker.number.int(100),
        cityId: cityData.id,
        stateId: stateData.id
      }
    });

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    jest.clearAllMocks();

    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.serviceItemCostPrice.delete({ where: { id: serviceItemCostPriceData.id } });
    await prismaService.serviceItemCost.delete({ where: { id: serviceItemCostData.id } });
    await prismaService.serviceItemPrice.delete({ where: { id: serviceItemPriceData.id } });
    await prismaService.serviceItem.delete({ where: { id: serviceItemData.id } });
    await prismaService.kit.delete({ where: { id: kitData.id } });
    await prismaService.companyPriceTable.delete({ where: { id: companyPriceTableData.id } });
    await prismaService.priceTable.delete({ where: { id: priceTableData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });
    await prismaService.city.delete({ where: { id: cityData.id } });
    await prismaService.state.delete({ where: { id: stateData.id } });
    await prismaService.country.delete({ where: { id: countryData.id } });
    await prismaService.$disconnect();
    await app.close();
  });

  describe('findAllCase', () => {
    it('should return all services for users', async () => {
      const response = await request(app.getHttpServer())
        .get('/services')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: kitData.idNav,
            title: kitData.title
          })
        ])
      );
    });

    it('should not return all countries if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get('/services')
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('findByServiceIdCase', () => {
    it('should return all items in the service of the given id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/kits/${kitData.idNav}/items`)
        .query({ cityId: cityData.idNav })
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: serviceItemData.idNav,
            title: serviceItemData.title,
            external_id: serviceItemData.externalId,
            service_item_prices: expect.arrayContaining([
              expect.objectContaining({
                id: serviceItemPriceData.idNav,
                price: serviceItemPriceData.price
              })
            ]),
            service_item_costs: expect.arrayContaining([
              expect.objectContaining({
                id: serviceItemCostData.idNav,
                title: serviceItemCostData.title,
                external_id: serviceItemCostData.externalId,
                service_item_cost_prices: expect.arrayContaining([
                  expect.objectContaining({
                    id: serviceItemCostPriceData.idNav,
                    price: serviceItemCostPriceData.price
                  })
                ])
              })
            ])
          })
        ])
      );
    });

    it('should not return all items for non-existing service provide', async () => {
      const response = await request(app.getHttpServer())
        .get('/services/non-existing-service/items')
        .query({ cityId: cityData.idNav })
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('Service with id = non-existing-service not found');
    });

    it('should not return all items for non-existing city provide', async () => {
      const response = await request(app.getHttpServer())
        .get(`/kits/${kitData.idNav}/items`)
        .query({ cityId: 'non-existing-city-id' })
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('City with id = non-existing-city-id not found');
    });

    it('should not return all items for non-existing user provide', async () => {
      const nonExistingUserData = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.A2,
          role: Roles.COWORKER,
          companyId: companyData.id
        }
      });

      let nonExistingUserToken = await authService.generateToken(nonExistingUserData, true);
      nonExistingUserToken = `Bearer ${nonExistingUserToken}`;

      await prismaService.user.delete({ where: { id: nonExistingUserData.id } });

      const response = await request(app.getHttpServer())
        .get(`/kits/${kitData.idNav}/items`)
        .query({ cityId: 'non-existing-city-id' })
        .set('Authorization', nonExistingUserToken);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`User with id = ${nonExistingUserData.idNav} not found`);
    });

    it('should not return all items if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(`/kits/${kitData.idNav}/items`)
        .query({ cityId: cityData.idNav })
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('createOthersService', () => {
    let data: ICreateOtherKitDTO;

    beforeAll(() => {
      data = {
        cities: {
          id: cityData.idNav,
          label: cityData.name
        },
        kits: {
          id: '0',
          label: 'outros'
        },
        description: faker.word.words(4)
      };
    });

    it('should be able to create other services with the correct parameters', async () => {
      const response = await request(app.getHttpServer())
        .post('/services/other/items')
        .send(data)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.CREATED);
    });

    it('should not be able to create other services with non-existent user', async () => {
      const nonExistingUserData = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.A2,
          role: Roles.COWORKER,
          companyId: companyData.id
        }
      });

      let nonExistingUserToken = await authService.generateToken(nonExistingUserData, true);
      nonExistingUserToken = `Bearer ${nonExistingUserToken}`;

      await prismaService.user.delete({ where: { id: nonExistingUserData.id } });

      const response = await request(app.getHttpServer())
        .post('/services/other/items')
        .send(data)
        .set('Authorization', nonExistingUserToken);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`User with id = ${nonExistingUserData.idNav} not found`);
    });

    it('should not return all items if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .post('/services/other/items')
        .send(data)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('createService', () => {
    let data: ITotalValuesKitPricesDTO;

    beforeAll(() => {
      const totalFees = faker.number.int({ max: 100 });
      const totalCosts = faker.number.int({ max: 100 });

      data = {
        cityId: cityData.idNav,
        totalFees,
        totalCosts,
        total: totalFees + totalCosts
      };
    });

    it('should be able to create other services with the correct parameters', async () => {
      const response = await request(app.getHttpServer())
        .post(`/kits/${kitData.idNav}/items`)
        .send(data)
        .set('Authorization', token);

      const order = await prismaService.order.findFirst({
        where: {
          idNav: response.body.id
        }
      });

      const orderItems = await prismaService.orderItem.findMany({
        where: {
          orderId: order.id
        }
      });

      orderItems.map(
        async (orderItem) =>
          await prismaService.orderItemCost.deleteMany({
            where: {
              orderItemId: orderItem.id
            }
          })
      );

      await prismaService.orderItem.deleteMany({
        where: {
          orderId: order.id
        }
      });

      await prismaService.order.delete({
        where: {
          id: order.id
        }
      });

      expect(response.statusCode).toBe(HttpStatus.CREATED);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: order.idNav,
          company: expect.objectContaining({
            id: companyData.idNav,
            name: companyData.name
          }),
          user: expect.objectContaining({
            id: userData.idNav,
            name: userData.name
          }),
          service: expect.objectContaining({
            id: kitData.idNav,
            title: kitData.title
          }),
          total: data.total
        })
      );
    });

    it('should not be able to create other services with non-existent user', async () => {
      const nonExistingUserData = await prismaService.user.create({
        data: {
          name: faker.person.fullName(),
          email: faker.internet.email(),
          type: UserTypes.A2,
          role: Roles.COWORKER,
          companyId: companyData.id
        }
      });

      let nonExistingUserToken = await authService.generateToken(nonExistingUserData, true);
      nonExistingUserToken = `Bearer ${nonExistingUserToken}`;

      await prismaService.user.delete({ where: { id: nonExistingUserData.id } });

      const response = await request(app.getHttpServer())
        .post(`/kits/${kitData.idNav}/items`)
        .send(data)
        .set('Authorization', nonExistingUserToken);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(`User with id = ${nonExistingUserData.idNav} not found`);
    });

    it('should not be able to create other services with non-existent user', async () => {
      const response = await request(app.getHttpServer())
        .post('/services/non-existing-service-id/items')
        .send(data)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('Service with id = non-existing-service-id not found');
    });

    it('should not return all items if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .post(`/kits/${kitData.idNav}/items`)
        .send(data)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });
});
