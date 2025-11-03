import {
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  MethodNotAllowedException,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import type { Queue } from 'bullmq';
import type { PriceTable } from 'database';
import {
  EClassification,
  EPaymentMethod,
  type ICreateOrderInNetOffice,
  type IOrderCreateSuccessDataInNetOffice,
  type IOrderCreateSuccessResponseInNetOffice,
  NetOfficeCustomService
} from 'netoffice_custom';
import type { City } from 'src/modules/addresses/entities/City.entity';
import type { Country } from 'src/modules/addresses/entities/Country.entity';
import type { State } from 'src/modules/addresses/entities/State.entity';
import { FakeCitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/fakes/FakeCities.repository';
import { FakeCountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/fakes/FakeCountries.repository';
import { FakeStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/fakes/FakeStates.repository';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { Order, OrderItem } from 'src/modules/orders/entities';
import { FakeOrderItemsRepository } from 'src/modules/orders/repositories/OrderItemsRepository/fakes/FakeOrderItems.repository';
import { FakeOrdersRepository } from 'src/modules/orders/repositories/OrdersRepository/fakes/FakeOrders.repository';
import { FakePriceTableRepository } from 'src/modules/priceTable/storage/repositories/PriceTableRepository/fakes/FakePriceTable.repository';
import type {
  Service,
  ServiceItem,
  ServiceItemCost,
  ServiceItemCostPrice,
  ServiceItemPrice
} from 'src/modules/services/entities';
import { FakeServiceItemCostPriceRepository } from 'src/modules/services/repositories/ServiceItemCostPriceRepository/fakes/FakeServiceItemCostPrice.repository';
import { FakeServiceItemCostRepository } from 'src/modules/services/repositories/ServiceItemCostRepository/fakes/FakeServiceItemCost.repository';
import { FakeServiceItemPriceRepository } from 'src/modules/services/repositories/ServiceItemPriceRepository/fakes/FakeServiceItemPrice.repository';
import { FakeServiceItemRepository } from 'src/modules/services/repositories/ServiceItemRepository/fakes/FakeServiceItem.repository';
import { FakeServiceRepository } from 'src/modules/services/repositories/ServiceRepository/fakes/FakeService.repository';
import type { User } from 'src/modules/users/entities/User.entity';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import { OrderService } from '../implementations/Order.service';

const currentDate = new Date();

const createOrderData: ICreateOrderInNetOffice = {
  external_id: 1,
  external_source: 'any_external_source',
  customer_id: 1,
  ged_id: null,
  ged_name: 'any_ged_name',
  title: 'any_title',
  description: null,
  name: 'any_name',
  email: 'any_email',
  cnpj_payer: null,
  corporate_name_payer: null,
  payment_conditions: 'any_payment_conditions',
  additional_payment_information: 'any_additional_payment_information',
  payment_method: EPaymentMethod.SPOT,
  classification: EClassification.LEAD,
  scope_proposal: 'any_scope_proposal',
  related_areas_tags: [],
  deliberations: [
    {
      name: 'any_deliberation_name',
      services: [
        {
          code: 'any_service_code',
          state: 'any_service_state',
          city: 'any_service_city',
          costs_value: 100,
          quantity: 1,
          value: 400
        }
      ]
    }
  ]
};

const orderCreatedData: IOrderCreateSuccessDataInNetOffice = {
  proposal: {
    id: 1,
    create_date: currentDate.toISOString(),
    customer_id: createOrderData.customer_id,
    reference: 'any_reference',
    title: createOrderData.title,
    total_value: 500.0,
    seller: 'any_seller',
    tags: 'any_tag',
    status: 'any_status',
    sales_date: currentDate.toISOString(),
    scope: null,
    deliberations: [
      {
        id: 1,
        name: createOrderData.deliberations[0].name,
        services: [
          {
            service_id: 1,
            code: createOrderData.deliberations[0].services[0].code,
            state: createOrderData.deliberations[0].services[0].state,
            city: createOrderData.deliberations[0].services[0].city,
            costs_value: createOrderData.deliberations[0].services[0].costs_value.toString(),
            quantity: 1,
            value: createOrderData.deliberations[0].services[0].value.toString(),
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
    id: 1,
    status: 'any_status',
    customer_code: '1',
    case_code: '1',
    case_name: 'any_case_name',
    title: createOrderData.ged_name
  },
  commercial_ticket: {
    id: 1,
    protocol: '#1',
    create_date: currentDate.toISOString(),
    reference: createOrderData.external_source,
    reference_id: 1,
    customer_id: createOrderData.customer_id,
    ged_id: createOrderData.ged_id,
    opening_user: 'any_opening_user',
    user: 'any_user',
    title: createOrderData.title,
    tags: null,
    category_id: 1,
    template_id: 1,
    status: 'any_status',
    closing_date: currentDate.toISOString(),
    additional_fields: {
      '83': createOrderData.title,
      '88': '1',
      '96': createOrderData.name,
      '97': createOrderData.email,
      '1241': '1',
      '1247': null,
      '1249': null,
      '1256': null,
      '1257': null,
      '1270': null,
      '1271': null,
      '1295': createOrderData.payment_method,
      '1296': null,
      '1321': '1',
      '1373': createOrderData.classification,
      '1374': createOrderData.scope_proposal,
      '1376': null,
      '1593': '500,00',
      '1747': null
    }
  },
  operational_tickets: [
    {
      id: 2,
      protocol: '#2',
      create_date: currentDate.toISOString(),
      parent_id: 1,
      reference: 'any_reference',
      reference_id: 1,
      customer_id: createOrderData.customer_id,
      ged_id: createOrderData.ged_id,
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
};

describe('OrderService', () => {
  let fakeOrdersRepository: FakeOrdersRepository;
  let fakeOrderItemsRepository: FakeOrderItemsRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCountriesRepository: FakeCountriesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakeServiceRepository: FakeServiceRepository;
  let fakeServiceItemRepository: FakeServiceItemRepository;
  let fakeServiceItemPriceRepository: FakeServiceItemPriceRepository;
  let fakeServiceItemCostRepository: FakeServiceItemCostRepository;
  let fakeServiceItemCostPriceRepository: FakeServiceItemCostPriceRepository;
  let fakePriceTableRepository: FakePriceTableRepository;
  let netOfficeCustomService: NetOfficeCustomService;
  let clientMock: ClientProxy;
  const mockCreateOrderOnNetOfficeQueue = {
    add: jest.fn()
  };

  let orderService: OrderService;

  let order: Order;
  let orderItem: OrderItem;
  let company: Company;
  let user: User;
  let country: Country;
  let state: State;
  let city: City;
  let service: Service;
  let serviceItem: ServiceItem;
  let serviceItemPrice: ServiceItemPrice;
  let serviceItemCost: ServiceItemCost;
  let serviceItemCostPrice: ServiceItemCostPrice;
  let priceTable: PriceTable;

  beforeEach(async () => {
    fakeOrderItemsRepository = new FakeOrderItemsRepository();
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeUsersRepository = new FakeUsersRepository();
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeServiceItemCostPriceRepository = new FakeServiceItemCostPriceRepository();
    fakeServiceItemCostRepository = new FakeServiceItemCostRepository();
    fakeServiceItemPriceRepository = new FakeServiceItemPriceRepository();
    fakeServiceItemRepository = new FakeServiceItemRepository(
      fakeServiceItemPriceRepository,
      fakeServiceItemCostRepository,
      fakeServiceItemCostPriceRepository
    );
    fakeServiceRepository = new FakeServiceRepository(
      fakeServiceItemRepository,
      fakeServiceItemPriceRepository,
      fakeServiceItemCostRepository,
      fakeServiceItemCostPriceRepository
    );
    fakeOrdersRepository = new FakeOrdersRepository(
      fakeUsersRepository,
      fakeCompaniesRepository,
      fakeServiceRepository,
      fakeServiceItemRepository,
      fakeOrderItemsRepository,
      fakeCitiesRepository,
      fakeStatesRepository
    );
    fakePriceTableRepository = new FakePriceTableRepository();
    netOfficeCustomService = new NetOfficeCustomService();

    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    orderService = new OrderService(
      fakeOrdersRepository,
      netOfficeCustomService,
      mockCreateOrderOnNetOfficeQueue as unknown as Queue,
      clientMock
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    user = await fakeUsersRepository.create({
      name: 'any_user_name',
      email: 'any_user_email',
      companyId: company.id,
      role: 'ADMIN',
      type: 'A2'
    });

    country = await fakeCountriesRepository.create({
      name: 'any_country'
    });

    state = await fakeStatesRepository.create({
      name: 'any_state',
      countryId: country.id
    });

    city = await fakeCitiesRepository.create({
      name: 'any_city',
      stateId: state.id
    });

    service = await fakeServiceRepository.createService({
      title: 'any_service_title',
      externalId: 'any_service_external_id'
    });

    serviceItem = await fakeServiceItemRepository.createServiceItem({
      title: 'any_service_item_title',
      externalId: 'any_service_item_external_id',
      serviceId: service.id
    });

    priceTable = await fakePriceTableRepository.create({
      title: 'any_price_table_title'
    });

    serviceItemPrice = await fakeServiceItemPriceRepository.create({
      serviceItemId: serviceItem.id,
      priceTableId: priceTable.id,
      price: 400,
      cityId: city.id
    });

    serviceItemCost = await fakeServiceItemCostRepository.create({
      title: 'any_service_item_cost_title',
      externalId: 'any_service_item_cost_external_id',
      serviceItemId: serviceItem.id
    });

    serviceItemCostPrice = await fakeServiceItemCostPriceRepository.create({
      priceTableId: priceTable.id,
      serviceItemCostsId: serviceItemCost.id,
      price: 100,
      cityId: city.id
    });

    order = await fakeOrdersRepository.create({
      companyId: company.id,
      userId: user.id,
      serviceId: service.id,
      cityId: city.id,
      total: 500
    });

    orderItem = await fakeOrderItemsRepository.create({
      orderId: order.id,
      serviceItemId: serviceItem.id,
      total: serviceItemPrice.price,
      cost: 0,
      orderItemCosts: [
        {
          serviceItemCostId: serviceItemCost.id,
          total: serviceItemCostPrice.price
        }
      ]
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createOrderOnNetOfficeConnector', () => {
    it('should add orders to the CreateOrderOnNetOfficeQueue', async () => {
      const addSpy = jest.spyOn(mockCreateOrderOnNetOfficeQueue, 'add');

      await orderService.createOrderOnNetOfficeConnector();

      expect(addSpy).toHaveBeenCalledTimes(1);
      expect(addSpy).toHaveBeenCalledWith('CreateOrderOnNetOffice', { orderId: order.idNav });
    });
  });

  describe('createOrderOnNetOffice', () => {
    it('should successfully create order in NetOffice', async () => {
      const orderCreatedSuccessResponseInNetOfficeData: IOrderCreateSuccessResponseInNetOffice = {
        body: orderCreatedData,
        statusCode: 200,
        error: null
      };

      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockResolvedValue(orderCreatedSuccessResponseInNetOfficeData);

      const createOrder = await orderService.createOrderOnNetOffice(order.idNav);

      expect(createOrderMock).toHaveBeenCalledTimes(1);
      expect(createOrderMock).toHaveBeenCalledWith(
        expect.objectContaining({
          external_id: order.id,
          external_source: 'portal-a2',
          customer_id: Number(company.externalId),
          ged_id: null,
          ged_name: `[${company.name.replace(/[^\d]/g, '')}/${company.externalId}] - ${service.title}`,
          title: service.title,
          description: null,
          name: user.name,
          email: user.email,
          cnpj_payer: null,
          corporate_name_payer: null,
          payment_conditions: 'A2-Digital',
          additional_payment_information: '',
          payment_method: EPaymentMethod.SPOT,
          classification: EClassification.CLIENT,
          scope_proposal: 'Escopo',
          related_areas_tags: [],
          deliberations: expect.arrayContaining([
            expect.objectContaining({
              name: service.title,
              services: expect.arrayContaining([
                expect.objectContaining({
                  code: serviceItem.externalId,
                  city: city.name,
                  state: state.name,
                  quantity: 1,
                  value: orderItem.total,
                  costs_value: serviceItemCostPrice.price
                })
              ])
            })
          ])
        })
      );
      expect(clientMock.emit).toHaveBeenCalledTimes(1);
      expect(clientMock.emit).toHaveBeenCalledWith('newService', {
        user: {
          name: user.name,
          email: user.email,
          company: {
            name: company.name,
            externalId: company.externalId
          }
        },
        ticketId: createOrder.commercial_ticket.id,
        service: {
          title: service.title,
          externalId: service.externalId,
          serviceItems: expect.arrayContaining([
            {
              title: serviceItem.title,
              externalId: serviceItem.externalId
            }
          ])
        },
        totalFees: orderItem.total,
        totalCosts: orderItem.orderItemCosts.reduce((accumulator, currentValue) => {
          return accumulator + currentValue.total;
        }, 0),
        total: order.total
      });
      expect(createOrder).toBe(orderCreatedData);
    });

    it('should throw BadRequestException when order creation in NetOffice fails', async () => {
      const errorMessage = 'The deliberation attribute is mandatory.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should throw UnauthorizedException when order creation in NetOffice fails', async () => {
      const errorMessage = 'Access Denied.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new UnauthorizedException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should throw ForbiddenException when order creation in NetOffice fails', async () => {
      const errorMessage = 'Invalid token.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new ForbiddenException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(ForbiddenException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should throw NotFoundException when order creation in NetOffice fails', async () => {
      const errorMessage = 'We did not find the Commercial route on this endpoint.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new NotFoundException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should throw MethodNotAllowedException when order creation in NetOffice fails', async () => {
      const errorMessage = 'the GET method is not supported on the Commercial route.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new MethodNotAllowedException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(MethodNotAllowedException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });

    it('should throw InternalServerErrorException when order creation in NetOffice fails', async () => {
      const errorMessage = 'internal error.';
      const createOrderMock = jest.spyOn(netOfficeCustomService, 'createOrder');
      createOrderMock.mockRejectedValue(new InternalServerErrorException(errorMessage));

      try {
        await orderService.createOrderOnNetOffice(order.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(InternalServerErrorException);
        expect(error).toHaveProperty('message', errorMessage);
      }
    });
  });
});
