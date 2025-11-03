import {
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  MethodNotAllowedException,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import axios from 'axios';
import {
  EClassification,
  EPaymentMethod,
  type ICreateOrderInNetOffice,
  type IOrderCreationSuccessInNetOffice,
  NetOfficeCustomService
} from './netoffice_custom.service';

jest.mock('axios', () => {
  const mockAxios = jest.genMockFromModule<typeof axios>('axios');
  mockAxios.create = jest.fn(() => mockAxios);
  return mockAxios;
});

describe('NetOfficeCustomService', () => {
  let netOfficeCustomService: NetOfficeCustomService;
  const currentDate = new Date();
  const orderData: ICreateOrderInNetOffice = {
    external_id: 1,
    external_source: 'portal-a2',
    customer_id: 1,
    ged_id: null,
    ged_name: 'any_ged_name',
    title: 'any_title',
    description: null,
    name: 'any_name',
    email: 'any_name@example.com.br',
    cnpj_payer: null,
    corporate_name_payer: null,
    payment_conditions: 'any_payment_conditions',
    additional_payment_information: 'any_additional_payment_information',
    payment_method: EPaymentMethod.SPOT,
    classification: EClassification.LEAD,
    scope_proposal: 'any_scope_proposal',
    related_areas_tags: ['any_related_areas_tag'],
    deliberations: [
      {
        name: 'any_deliberation_name',
        services: [
          {
            code: 'any_service_code',
            state: 'any_state',
            city: 'any_city',
            costs_value: 100,
            quantity: 1,
            value: 400.0
          }
        ]
      }
    ]
  };
  const mockOrderData: IOrderCreationSuccessInNetOffice = {
    endpoint: 'any_endpoint',
    response: 'Success',
    message: 'any_message',
    data: {
      proposal: {
        id: 1,
        create_date: currentDate.toISOString(),
        customer_id: orderData.customer_id,
        reference: 'any_reference',
        title: orderData.title,
        total_value: 500,
        seller: 'any_seller',
        tags: 'any_tag',
        status: 'any_status',
        sales_date: currentDate.toISOString(),
        scope: null,
        deliberations: [
          {
            id: 1,
            name: orderData.deliberations[0].name,
            services: [
              {
                service_id: 1,
                code: orderData.deliberations[0].services[0].code,
                state: orderData.deliberations[0].services[0].state,
                city: orderData.deliberations[0].services[0].city,
                costs_value: orderData.deliberations[0].services[0].costs_value.toString(),
                quantity: orderData.deliberations[0].services[0].quantity,
                value: orderData.deliberations[0].services[0].value.toString(),
                government_agency: null,
                checkouts: {
                  '2': true
                }
              }
            ]
          }
        ]
      },
      ged: {
        status: 'any_ged_status',
        id: 1,
        customer_code: '1',
        case_code: '1',
        case_name: 'any_case_name',
        title: orderData.ged_name
      },
      commercial_ticket: {
        id: 2,
        protocol: 'any_protocol',
        create_date: currentDate.toISOString(),
        reference: orderData.external_source,
        reference_id: orderData.external_id,
        customer_id: orderData.customer_id,
        ged_id: 1,
        opening_user: 'any_opening_user',
        user: 'any_user',
        title: orderData.title,
        tags: 'any_tag',
        category_id: 1,
        template_id: 1,
        status: 'any_status',
        closing_date: currentDate.toISOString(),
        additional_fields: {
          '83': orderData.title,
          '88': '1',
          '96': orderData.name,
          '97': orderData.email,
          '1241': '1',
          '1247': null,
          '1249': null,
          '1256': null,
          '1257': null,
          '1270': orderData.payment_conditions,
          '1271': orderData.additional_payment_information,
          '1295': orderData.payment_method,
          '1296': null,
          '1321': '1',
          '1373': orderData.classification,
          '1374': orderData.scope_proposal,
          '1376': orderData.related_areas_tags[0],
          '1593': '500',
          '1747': null
        }
      },
      operational_tickets: [
        {
          id: 3,
          protocol: 'any_protocol',
          create_date: currentDate.toISOString(),
          parent_id: 2,
          reference: 'any_reference',
          reference_id: 1,
          customer_id: orderData.customer_id,
          ged_id: 1,
          opening_user: 'any_opening_user',
          user: 'any_user',
          title: 'any_title',
          tags: '',
          category_id: 1,
          template_id: 1,
          status: 'any_status',
          closing_date: null,
          government_agency: null
        }
      ]
    }
  };

  beforeEach(() => {
    netOfficeCustomService = new NetOfficeCustomService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createOrder', () => {
    it('should create an order successfully', async () => {
      const responseData = {
        status: 201,
        data: mockOrderData
      };

      (axios.post as jest.Mock).mockResolvedValueOnce(responseData);

      const result = await netOfficeCustomService.createOrder(orderData);

      expect(result.body).toEqual(mockOrderData.data);
      expect(result.statusCode).toEqual(201);
      expect(result.error).toBeNull();
    });

    it('should handle failed order creation and return error message from API', async () => {
      const errorMessage = 'Failed to create order';
      const responseData = {
        status: 400,
        data: { ...mockOrderData, response: 'Error', message: errorMessage }
      };

      (axios.post as jest.Mock).mockResolvedValueOnce(responseData);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should handle failed order creation with UnauthorizedException', async () => {
      const errorMessage = 'Access Denied';
      const errorResponse = {
        response: {
          status: 401,
          data: { message: errorMessage }
        }
      };

      (axios.post as jest.Mock).mockRejectedValueOnce(errorResponse);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should handle failed order creation with ForbiddenException', async () => {
      const errorMessage = 'Invalid token';
      const errorResponse = {
        response: {
          status: 403,
          data: { message: errorMessage }
        }
      };

      (axios.post as jest.Mock).mockRejectedValueOnce(errorResponse);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(ForbiddenException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should handle failed order creation with NotFoundException', async () => {
      const errorMessage = 'Invalid token';
      const errorResponse = {
        response: {
          status: 404,
          data: { message: errorMessage }
        }
      };

      (axios.post as jest.Mock).mockRejectedValueOnce(errorResponse);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should handle failed order creation with MethodNotAllowedException', async () => {
      const errorMessage = 'Invalid token';
      const errorResponse = {
        response: {
          status: 405,
          data: { message: errorMessage }
        }
      };

      (axios.post as jest.Mock).mockRejectedValueOnce(errorResponse);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(MethodNotAllowedException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should handle failed order creation with InternalServerErrorException', async () => {
      const errorMessage = 'Failed to create order';
      const errorResponse = {
        response: {
          status: 500,
          data: { message: errorMessage }
        }
      };

      (axios.post as jest.Mock).mockRejectedValueOnce(errorResponse);

      try {
        await netOfficeCustomService.createOrder(orderData);
      } catch (error) {
        expect(error).toBeInstanceOf(InternalServerErrorException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });
  });
});
