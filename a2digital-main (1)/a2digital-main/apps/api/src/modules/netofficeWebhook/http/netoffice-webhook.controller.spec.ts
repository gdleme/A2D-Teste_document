import { HttpStatus, type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { NetOfficeWebhookController } from './netoffice-webhook.controller';

describe('NetOfficeWebhookController', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [NetOfficeWebhookController]
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should return 200 when receiving a valid webhook', async () => {
    const payload = {
      someKey: 'someValue'
    };

    const headers = {
      'x-custom-header': 'abc123'
    };

    const response = await request(app.getHttpServer())
      .post('/netoffice-webhook')
      .set(headers)
      .send(payload);

    expect(response.status).toBe(HttpStatus.OK);
    expect(response.body).toEqual({
      message: 'Webhook recebido com sucesso'
    });
  });

  it('must handle simulated internal erroro', async () => {
    const controller = app.get(NetOfficeWebhookController) as NetOfficeWebhookController;

    // Simula erro sobrescrevendo o método do controller
    jest.spyOn(controller, 'handleWebhook').mockImplementationOnce(async () => {
      throw new Error('Erro simulado');
    });

    const response = await request(app.getHttpServer()).post('/netoffice-webhook').send({});

    expect(response.status).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(response.body).toHaveProperty('message', 'Erro ao processar webhook');
  });
});
