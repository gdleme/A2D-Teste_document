/* eslint-disable camelcase */
import { faker } from '@faker-js/faker';
import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { Roles, UserTypes } from 'database';
import { AppModule } from 'src/app.module';
import { AuthService } from 'src/modules/auth/services/auth.service';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Service } from 'src/modules/kits/entities/Kit';
import type { ServiceItem } from 'src/modules/kits/entities/ServiceItem';
import type { ServiceItemPrice } from 'src/modules/kits/entities/ServiceItemPrice';
import type { User } from 'src/modules/users/entities/User.entity';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { type SheetInfo, XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import * as request from 'supertest';
import type { CompanyPriceTable } from '../entities/CompanyPriceTable.entity';
import type { PriceTable } from '../entities/PriceTable.entity';

describe('PriceTableController', () => {
  const currentDate = new Date();
  const futureDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);

  let token: string;
  let userData: User;
  let companyData: Company;
  let priceTableData: PriceTable;
  let companyPriceTableData: CompanyPriceTable;
  let serviceData: Service;
  let serviceItemData: ServiceItem;
  let serviceItemPriceData: ServiceItemPrice;

  let sheetFees: SheetInfo;
  let sheetCosts: SheetInfo;
  let file: Buffer;
  let xlsxService: XlsxService;

  let app: INestApplication;
  let authService: AuthService;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const appModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    prismaService = appModule.get<PrismaService>(PrismaService);
    authService = appModule.get<AuthService>(AuthService);

    app = appModule.createNestApplication();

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

    priceTableData = await prismaService.priceTable.create({
      data: {
        title: companyData.name
      }
    });

    companyPriceTableData = await prismaService.companyPriceTable.create({
      data: {
        priceTableId: priceTableData.id,
        companyId: companyData.id,
        expiredAt: futureDate
      }
    });

    serviceData = await prismaService.service.create({
      data: {
        title: faker.commerce.product(),
        externalId: faker.string.uuid()
      }
    });

    serviceItemData = await prismaService.serviceItem.create({
      data: {
        title: faker.commerce.productName(),
        externalId: faker.string.uuid(),
        serviceId: serviceData.id
      }
    });

    serviceItemPriceData = await prismaService.serviceItemPrice.create({
      data: {
        serviceItemId: serviceItemData.id,
        priceTableId: priceTableData.id,
        price: faker.number.int(100)
      }
    });

    sheetFees = {
      name: 'Honorários',
      columns: ['servico', 'codigo_netoffice', 'descricao', 'valor', 'cidade', 'estado'],
      data: [['Service Test 123', '123', 'Description Test 456', '100', '', '']]
    };

    sheetCosts = {
      name: 'Custas',
      columns: ['codigo_netoffice', 'custas', 'descricao', 'valor', 'cidade', 'estado'],
      data: [['123', '1', 'Description 789', '50', '', '']]
    };

    xlsxService = new XlsxService();
    file = await xlsxService.generateExcelWithMultipleSheets([sheetFees, sheetCosts]);

    token = await authService.generateToken(userData, true);
    token = `Bearer ${token}`;

    await app.init();
  });

  afterAll(async () => {
    await prismaService.serviceItemPrice.delete({ where: { id: serviceItemPriceData.id } });
    await prismaService.serviceItem.delete({ where: { id: serviceItemData.id } });
    await prismaService.service.delete({ where: { id: serviceData.id } });
    await prismaService.companyPriceTable.deleteMany({ where: { companyId: companyData.id } });
    await prismaService.priceTable.delete({ where: { id: priceTableData.id } });
    await prismaService.user.delete({ where: { id: userData.id } });
    await prismaService.company.delete({ where: { id: companyData.id } });

    await prismaService.$disconnect();
    await app.close();
  });

  describe('listAllCase', () => {
    it('should be able to list all price table', async () => {
      const response = await request(app.getHttpServer())
        .get('/price-table')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: priceTableData.idNav,
            title: priceTableData.title,
            company_price_tables: expect.arrayContaining([
              expect.objectContaining({
                id: companyPriceTableData.idNav,
                expired_at: companyPriceTableData.expiredAt.toISOString()
              })
            ]),
            created_at: priceTableData.createdAt.toISOString(),
            updated_at: priceTableData.updatedAt.toISOString()
          })
        ])
      );
    });

    it('should be able to list all price table considering filters', async () => {
      const response = await request(app.getHttpServer())
        .get(`/price-table?per=10&title=${priceTableData.title}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body.data).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: priceTableData.idNav,
            title: priceTableData.title,
            company_price_tables: expect.arrayContaining([
              expect.objectContaining({
                id: companyPriceTableData.idNav,
                expired_at: companyPriceTableData.expiredAt.toISOString()
              })
            ]),
            created_at: priceTableData.createdAt.toISOString(),
            updated_at: priceTableData.updatedAt.toISOString()
          })
        ])
      );
      expect(response.body.links).toStrictEqual(
        expect.objectContaining({
          prev: null,
          self: '/price-table?per=10&page=1',
          next: null,
          first: '/price-table?per=10&page=1',
          last: '/price-table?per=10&page=1'
        })
      );
      expect(response.body.meta).toStrictEqual(
        expect.objectContaining({
          current_page: 1,
          next_page: null,
          prev_page: null,
          total_pages: 1,
          total_count: 1
        })
      );
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get('/price-table')
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('findByIdCase', () => {
    it('should be able to list price table by the given id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/price-table/${priceTableData.idNav}`)
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          id: priceTableData.idNav,
          title: priceTableData.title,
          company_price_tables: expect.arrayContaining([
            expect.objectContaining({
              id: companyPriceTableData.idNav,
              expired_at: companyPriceTableData.expiredAt.toISOString()
            })
          ]),
          service_items: expect.arrayContaining([
            expect.objectContaining({
              id: serviceItemData.idNav,
              title: serviceItemData.title,
              external_id: serviceItemData.externalId,
              service_item_price: expect.objectContaining({
                id: serviceItemPriceData.idNav,
                price: serviceItemPriceData.price
              })
            })
          ]),
          created_at: priceTableData.createdAt.toISOString(),
          updated_at: priceTableData.updatedAt.toISOString()
        })
      );
    });

    it('should generate an error if the price table is not found', async () => {
      const response = await request(app.getHttpServer())
        .get('/price-table/non-existing-price-table-id')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(
        'Price table with id = non-existing-price-table-id not found'
      );
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(`/price-table/${priceTableData.idNav}`)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('updateCase', () => {
    it('should be able to update price table by the given id', async () => {
      const response = await request(app.getHttpServer())
        .put(`/price-table/${priceTableData.idNav}`)
        .set('Authorization', token)
        .send({
          companyPriceTable: {
            id: companyPriceTableData.idNav,
            expiredAt: futureDate.toDateString()
          },
          serviceItemPrice: {
            id: serviceItemPriceData.idNav,
            price: 120
          }
        });

      const expiredAtExpected = futureDate;
      expiredAtExpected.setHours(0, 0, 0, 0);
      expiredAtExpected.setDate(expiredAtExpected.getDate() + 1);

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.body).toStrictEqual(
        expect.objectContaining({
          price_table: expect.objectContaining({
            id: priceTableData.idNav,
            title: priceTableData.title,
            created_at: priceTableData.createdAt.toISOString()
          }),
          company_price_table: expect.objectContaining({
            id: companyPriceTableData.idNav,
            expired_at: expiredAtExpected.toISOString()
          }),
          service_item_price: expect.objectContaining({
            id: serviceItemPriceData.idNav,
            price: 120
          }),
          service_item_cost_prices: []
        })
      );
    });

    it('should not be able to update the price table with an non-existing price table id', async () => {
      const response = await request(app.getHttpServer())
        .get('/price-table/non-existing-price-table-id')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(
        'Price table with id = non-existing-price-table-id not found'
      );
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .put(`/price-table/${priceTableData.idNav}`)
        .set('Authorization', 'non-existing-token')
        .send({
          companyPriceTable: {
            id: companyPriceTableData.idNav,
            expiredAt: futureDate.toDateString()
          },
          serviceItemPrice: {
            id: serviceItemPriceData.idNav,
            price: 120
          }
        });

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('bulkCreationCase', () => {
    it('should be able to create a bulk price table', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', file, 'example.csv');

      const service = await prismaService.service.findFirst({
        where: {
          title: 'Service Test 123'
        },
        include: {
          serviceItems: {
            include: {
              serviceItemPrices: true,
              serviceItemCosts: {
                include: {
                  serviceItemCostPrices: true
                }
              }
            }
          }
        }
      });

      await prismaService.serviceItemCostPrice.delete({
        where: { id: service.serviceItems[0].serviceItemCosts[0].serviceItemCostPrices[0].id }
      });
      await prismaService.serviceItemCost.delete({
        where: { id: service.serviceItems[0].serviceItemCosts[0].id }
      });
      await prismaService.serviceItemPrice.delete({
        where: { id: service.serviceItems[0].serviceItemPrices[0].id }
      });
      await prismaService.serviceItem.delete({ where: { id: service.serviceItems[0].id } });
      await prismaService.service.delete({ where: { id: service.id } });

      expect(response.body).toStrictEqual(
        expect.objectContaining({
          fees: {
            imported_quantity: 1,
            not_imported_quantity: 0,
            failed_imports: []
          },
          costs: {
            imported_quantity: 1,
            not_imported_quantity: 0,
            failed_imports: []
          }
        })
      );
    });

    it('should be able to create a bulk price table for a company', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', file, 'example.csv')
        .field('companyId', companyData.idNav)
        .field('expiredAt', futureDate.toDateString());

      const service = await prismaService.service.findFirst({
        where: {
          title: 'Service Test 123'
        },
        include: {
          serviceItems: {
            include: {
              serviceItemPrices: true,
              serviceItemCosts: {
                include: {
                  serviceItemCostPrices: true
                }
              }
            }
          }
        }
      });

      await prismaService.serviceItemCostPrice.delete({
        where: { id: service.serviceItems[0].serviceItemCosts[0].serviceItemCostPrices[0].id }
      });
      await prismaService.serviceItemCost.delete({
        where: { id: service.serviceItems[0].serviceItemCosts[0].id }
      });
      await prismaService.serviceItemPrice.delete({
        where: { id: service.serviceItems[0].serviceItemPrices[0].id }
      });
      await prismaService.serviceItem.delete({ where: { id: service.serviceItems[0].id } });
      await prismaService.service.delete({ where: { id: service.id } });

      expect(response.body).toStrictEqual(
        expect.objectContaining({
          fees: {
            imported_quantity: 1,
            not_imported_quantity: 0,
            failed_imports: []
          },
          costs: {
            imported_quantity: 1,
            not_imported_quantity: 0,
            failed_imports: []
          }
        })
      );
    });

    it('should not be able to create a bulk price list for a company without an expiration date', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', file, 'example.csv')
        .field('companyId', companyData.idNav);

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe(
        `Table expiration date for company with id = ${companyData.idNav} not defined`
      );
    });

    it('should not be able to create a bulk price list for a non-existent company', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', file, 'example.csv')
        .field('companyId', 'non-existing-company-id')
        .field('expiredAt', futureDate.toDateString());

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe('Company with id = non-existing-company-id not found');
    });

    it('should not be possible to create bulk costs for NetOffice code corresponding to a non-existent serviceItem', async () => {
      const sheetCosts = {
        name: 'Custas',
        columns: ['codigo_netoffice', 'custas', 'descricao', 'valor', 'cidade', 'estado'],
        data: [['91w8s', '1', 'Description 789', '50', '', '']]
      };

      const fileFake = await xlsxService.generateExcelWithMultipleSheets([sheetFees, sheetCosts]);

      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', fileFake, 'example.csv');

      const service = await prismaService.service.findFirst({
        where: {
          title: 'Service Test 123'
        },
        include: {
          serviceItems: {
            include: {
              serviceItemPrices: true,
              serviceItemCosts: {
                include: {
                  serviceItemCostPrices: true
                }
              }
            }
          }
        }
      });

      await prismaService.serviceItemPrice.delete({
        where: { id: service.serviceItems[0].serviceItemPrices[0].id }
      });
      await prismaService.serviceItem.delete({ where: { id: service.serviceItems[0].id } });
      await prismaService.service.delete({ where: { id: service.id } });

      expect(response.body).toStrictEqual(
        expect.objectContaining({
          fees: {
            imported_quantity: 1,
            not_imported_quantity: 0,
            failed_imports: []
          },
          costs: {
            imported_quantity: 0,
            not_imported_quantity: 1,
            failed_imports: expect.arrayContaining([
              expect.objectContaining({
                reason: 'ServiceItem with externalId = 91w8s not found',
                data: expect.objectContaining({
                  codigo_netoffice: '91w8s',
                  custas: '1',
                  descricao: 'Description 789',
                  valor: '50',
                  cidade: '',
                  estado: ''
                })
              })
            ])
          }
        })
      );
    });

    it('should not be able to create a bulk price list for a non-existent company', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', token)
        .attach('file', null, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('No files sent');
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .post('/price-table/bulk-create')
        .set('Authorization', 'non-existing-token')
        .attach('file', file, 'example.csv');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('deleteCase', () => {
    it('should be able to delete a price table', async () => {
      const priceTable = await prismaService.priceTable.create({
        data: {
          title: 'price-table-for-delete'
        }
      });

      const response = await request(app.getHttpServer())
        .delete(`/price-table/${priceTable.idNav}`)
        .set('Authorization', token);

      const existPriceTable = await prismaService.priceTable.findUnique({
        where: {
          id: priceTable.id
        }
      });

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      expect(existPriceTable).toBe(null);
    });

    it('should generate an error if the price table is not found', async () => {
      const response = await request(app.getHttpServer())
        .delete('/price-table/non-existing-price-table-id')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(
        'Price table with id = non-existing-price-table-id not found'
      );
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .delete(`/price-table/${priceTableData.idNav}`)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('bulkDeleteCase', () => {
    it('should be able to delete a price table', async () => {
      const [priceTable1, priceTable2] = await Promise.all([
        prismaService.priceTable.create({
          data: {
            title: 'price-table-for-delete-1'
          }
        }),
        prismaService.priceTable.create({
          data: {
            title: 'price-table-for-delete-2'
          }
        })
      ]);

      const response = await request(app.getHttpServer())
        .delete('/price-table/bulk-remove')
        .set('Authorization', token)
        .send({
          ids: [priceTable1.idNav, priceTable2.idNav]
        });

      const existPriceTable = await prismaService.priceTable.findMany({
        where: {
          OR: [
            {
              id: priceTable1.id
            },
            {
              id: priceTable2.id
            }
          ]
        }
      });

      expect(response.statusCode).toBe(HttpStatus.NO_CONTENT);
      expect(existPriceTable).toHaveLength(0);
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .delete('/price-table/bulk-remove')
        .set('Authorization', 'non-existing-token')
        .send({
          ids: [priceTableData.idNav]
        });

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });

  describe('generatePriceTableCase', () => {
    it('should be able to generate a table in xlsx by the given price table id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/price-table/${priceTableData.idNav}/download`)
        .set('Authorization', token);

      const contentDispositionExpected = new RegExp(
        `attachment; filename=${priceTableData.title}-price-table-[\\s\\S]*` + '.xlsx'
      );

      expect(response.statusCode).toBe(HttpStatus.OK);
      expect(response.header).toStrictEqual(
        expect.objectContaining({
          'content-type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'content-disposition': expect.stringMatching(contentDispositionExpected)
        })
      );
    });

    it('should not be able to generate a table in xlsx with an non-existing price table id', async () => {
      const response = await request(app.getHttpServer())
        .get('/price-table/non-existing-price-table-id/download')
        .set('Authorization', token);

      expect(response.statusCode).toBe(HttpStatus.NOT_FOUND);
      expect(response.body.message).toBe(
        'Price table with id = non-existing-price-table-id not found'
      );
    });

    it('should not return all price tables if an invalid token is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(`/price-table/${priceTableData.idNav}/download`)
        .set('Authorization', 'non-existing-token');

      expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
      expect(response.body.message).toBe('Invalid bearer token');
    });
  });
});
