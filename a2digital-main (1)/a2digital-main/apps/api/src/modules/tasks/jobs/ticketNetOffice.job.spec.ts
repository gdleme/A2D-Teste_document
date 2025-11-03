import { BadRequestException } from '@nestjs/common';
import type {
  IApiProvider,
  IApiProviderResponse
} from 'src/shared/providers/APIs/models/IApiProvider';
import type { ICreateTicketNetOfficeJobDTO } from '../dtos';
import { TicketNetOfficeJob } from './ticketNetOffice.job';

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

const mockPost = (returnValue: IApiProviderResponse<unknown>) => {
  (apiProviderMock.post as jest.Mock).mockResolvedValue(returnValue);
};

const params: ICreateTicketNetOfficeJobDTO = {
  companyId: 1,
  description: 'any_ticket_description',
  projectId: 1,
  subject: 'any_ticket_subject'
};

describe('TicketNetOfficeJob', () => {
  let iApiProvider: IApiProvider;

  let ticketNetOfficeJob: TicketNetOfficeJob;

  beforeEach(async () => {
    iApiProvider = apiProviderMock;
    ticketNetOfficeJob = new TicketNetOfficeJob(iApiProvider);
  });

  describe('AddTicket', () => {
    it('should be able to create a ticket in netOffice successfully', async () => {
      const mockResponse = {
        statusCode: 200,
        body: {
          // eslint-disable-next-line camelcase
          id_ticket: '123',
          protocolo: '0123',
          resposta: 'Sucesso'
        },
        error: null
      };

      mockPost(mockResponse);

      const result = await ticketNetOfficeJob.AddTicket(params);

      expect(result).toEqual(mockResponse.body);
    });

    it('should not be able to create a ticket in netOffice', async () => {
      const mockResponse = {
        statusCode: 401,
        body: null,
        error: 'error'
      };

      mockPost(mockResponse);

      expect.assertions(2);

      try {
        await ticketNetOfficeJob.AddTicket(params);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Company with externalId = ${params.companyId} not found in NetOffice`
        );
      }
    });

    it('should not be able to create a ticket in netOffice returning status 200 with error in body', async () => {
      const mockResponse = {
        statusCode: 200,
        body: {
          // eslint-disable-next-line camelcase
          id_ticket: '',
          protocolo: '',
          resposta: 'erro'
        },
        error: null
      };

      mockPost(mockResponse);

      expect.assertions(2);

      try {
        await ticketNetOfficeJob.AddTicket(params);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', mockResponse.body.resposta);
      }
    });
  });
});
