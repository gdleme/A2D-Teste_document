import { NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { Roles, UserTypes } from 'database';
import type { IApiProvider } from '../../../../shared/providers/APIs/models/IApiProvider';
import { ICreateOtherKitDTO, ITotalValuesKitPricesDTO } from '../../dtos';
import type { Kit } from '../../entities/Kit';
import type { ServiceItem } from '../../entities/ServiceItem';
import type { ServiceItemCost } from '../../entities/ServiceItemCost';
import type { ServiceItemCostPrice } from '../../entities/ServiceItemCostPrice';
import type { ServiceItemPrice } from '../../entities/ServiceItemPrice';
import type { FakeKitRepository } from '../../repositories/KitRepository/fake/FakeKit.repository';
import { FakeServiceItemCostPriceRepository } from '../../repositories/ServiceItemCostPriceRepository/fakes/FakeServiceItemCostPrice.repository';
import { FakeServiceItemCostRepository } from '../../repositories/ServiceItemCostRepository/fakes/FakeServiceItemCost.repository';
import { FakeServiceItemPriceRepository } from '../../repositories/ServiceItemPriceRepository/fakes/FakeServiceItemPrice.repository';
import { FakeServiceItemRepository } from '../../repositories/ServiceItemRepository/fake/FakeServiceItem.repository';
import type { KitService } from './kit.service';
const jest = require('jest');

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

describe('KitService', () => {
  let fakeServiceItemPriceRepository: FakeServiceItemPriceRepository;
  let fakeServiceItemCostRepository: FakeServiceItemCostRepository;
  let fakeServiceItemCostPriceRepository: FakeServiceItemCostPriceRepository;
  let fakeKitRepository: FakeKitRepository;
  let fakeServiceItemRepository: FakeServiceItemRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let fakeCitiesRepository: FakeCitiesRepository;
  let fakePriceTableRepository: FakePriceTableRepository;
  let fakeCompanyPriceTableRepository: FakeCompanyPriceTableRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeCountriesRepository: FakeCountriesRepository;
  let fakeStatesRepository: FakeStatesRepository;
  let projectNetOfficeJob: ProjectNetOfficeJob;
  let ticketNetOfficeJob: TicketNetOfficeJob;
  let iApiProvider: IApiProvider;
  let fakeOrdersRepository: FakeOrdersRepository;
  let fakeOrderItemsRepository: FakeOrderItemsRepository;

  let kit: Kit;
  let serviceItem: ServiceItem;
  let company: Company;
  let user: User;
  let country: Country;
  let state: State;
  let city: City;
  let priceTable: PriceTable;
  let serviceItemPrice: ServiceItemPrice;
  let serviceItemCost: ServiceItemCost;
  let serviceItemCostPrice: ServiceItemCostPrice;
  let clientMock: ClientProxy;

  let kitService: KitService;

  beforeAll(async () => {
    fakeServiceItemPriceRepository = new FakeServiceItemPriceRepository();
    fakeServiceItemCostRepository = new FakeServiceItemCostRepository();
    fakeServiceItemCostPriceRepository = new FakeServiceItemCostPriceRepository();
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
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCitiesRepository = new FakeCitiesRepository(fakeStatesRepository);
    fakeStatesRepository = new FakeStatesRepository(fakeCitiesRepository);
    fakeCompaniesRepository = new FakeCompaniesRepository(fakeUsersRepository);
    fakeUsersRepository = new FakeUsersRepository(fakeCompaniesRepository);
    fakeCompanyPriceTableRepository = new FakeCompanyPriceTableRepository();
    fakePriceTableRepository = new FakePriceTableRepository(
      fakeCompaniesRepository,
      fakeCompanyPriceTableRepository
    );
    fakeCountriesRepository = new FakeCountriesRepository(fakeStatesRepository);
    fakeOrdersRepository = new FakeOrdersRepository();
    fakeOrderItemsRepository = new FakeOrderItemsRepository();

    iApiProvider = apiProviderMock;

    projectNetOfficeJob = new ProjectNetOfficeJob(iApiProvider);
    ticketNetOfficeJob = new TicketNetOfficeJob(iApiProvider);

    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    serviceService = new ServiceService(
      fakeServiceRepository,
      fakeUsersRepository,
      fakeCitiesRepository,
      fakePriceTableRepository,
      fakeCompanyPriceTableRepository,
      projectNetOfficeJob,
      ticketNetOfficeJob,
      clientMock,
      fakeOrdersRepository,
      fakeOrderItemsRepository
    );

    service = await fakeServiceRepository.createService({
      title: 'any_title'
    });

    serviceItem = await fakeServiceItemRepository.createServiceItem({
      title: 'any_title',
      serviceId: service.id,
      externalId: 'any_service_item_external_id'
    });

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    user = await fakeUsersRepository.create({
      name: 'any_user_name',
      companyId: company.id,
      email: 'any_user_email',
      type: UserTypes.CUSTOMER,
      role: Roles.ADMIN
    });

    country = await fakeCountriesRepository.create({
      name: 'any_country_name'
    });

    state = await fakeStatesRepository.create({
      name: 'any_state_name',
      countryId: country.id
    });

    city = await fakeCitiesRepository.create({
      name: 'any_city_name',
      stateId: state.id
    });

    priceTable = await fakePriceTableRepository.create({
      title: 'standard'
    });

    serviceItemPrice = await fakeServiceItemPriceRepository.create({
      serviceItemId: serviceItem.id,
      price: 50,
      priceTableId: priceTable.id,
      cityId: city.id
    });

    serviceItemCost = await fakeServiceItemCostRepository.create({
      title: 'any_service_item_cost_title',
      serviceItemId: serviceItem.id,
      externalId: 'any_service_item_cost_external_id'
    });

    serviceItemCostPrice = await fakeServiceItemCostPriceRepository.create({
      serviceItemCostsId: serviceItemCost.id,
      priceTableId: priceTable.id,
      price: 50,
      cityId: city.id,
      stateId: state.id
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should be able to list all services', async () => {
      const services = await serviceService.findAll();

      expect(services).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            title: service.title
          })
        ])
      );
    });
  });

  describe('findByServiceId', () => {
    it('should be able to list all serviceItems for service', async () => {
      const serviceWithServiceItems = await serviceService.findByServiceId(
        service.idNav,
        user.idNav,
        city.idNav
      );

      expect(serviceWithServiceItems).toStrictEqual(
        expect.objectContaining({
          title: service.title,
          serviceItems: expect.arrayContaining([
            expect.objectContaining({
              externalId: serviceItem.externalId,
              title: serviceItem.title,
              serviceId: serviceItem.serviceId,
              serviceItemPrices: expect.arrayContaining([
                expect.objectContaining({
                  serviceItemId: serviceItemPrice.serviceItemId,
                  priceTableId: serviceItemPrice.priceTableId,
                  price: serviceItemPrice.price,
                  cityId: serviceItemPrice.cityId
                })
              ]),
              serviceItemCosts: expect.arrayContaining([
                expect.objectContaining({
                  title: serviceItemCost.title,
                  externalId: serviceItemCost.externalId,
                  serviceItemCostPrices: expect.arrayContaining([
                    expect.objectContaining({
                      serviceItemCostsId: serviceItemCostPrice.serviceItemCostsId,
                      priceTableId: serviceItemCostPrice.priceTableId,
                      price: serviceItemCostPrice.price,
                      cityId: serviceItemCostPrice.cityId
                    })
                  ])
                })
              ])
            })
          ])
        })
      );
    });

    it('should not be able to list all serviceItems of the service with a non-existent user', async () => {
      expect.assertions(2);

      try {
        await serviceService.findByServiceId(service.idNav, 'non-existing-user-id', city.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with id = non-existing-user-id not found');
      }
    });

    it('should not be able to list all serviceItems of the service with a non-existent city', async () => {
      expect.assertions(2);

      try {
        await serviceService.findByServiceId(service.idNav, user.idNav, 'non-existing-city-id');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'City with id = non-existing-city-id not found');
      }
    });

    it('should not be able to list all serviceItems of the service with a non-existent service', async () => {
      expect.assertions(2);

      try {
        await serviceService.findByServiceId('non-existing-service-id', user.idNav, city.idNav);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Service with id = non-existing-service-id not found'
        );
      }
    });
  });

  describe('createOtherServiceNetOffice', () => {
    let data: ICreateOtherServiceDTO;

    beforeAll(() => {
      data = {
        cities: {
          id: city.idNav,
          label: city.name
        },
        services: {
          id: '0',
          label: 'outros'
        },
        description: 'any_service_description'
      };
    });

    it('should be able to create other services with the correct parameters', async () => {
      await serviceService.createOtherServiceNetOffice(user.idNav, data);

      expect(clientMock.emit).toHaveBeenCalledTimes(1);
      expect(clientMock.emit).toHaveBeenCalledWith('newService', {
        user: { ...user, company },
        ticketId: 'other_services',
        description: data.description,
        cityName: data.cities.label
      });
    });

    it('should not be able to create other services with non-existent user', async () => {
      expect.assertions(2);

      try {
        await serviceService.createOtherServiceNetOffice('non-existing-user-id', data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with id = non-existing-user-id not found');
      }
    });
  });

  describe('createServiceNetOffice', () => {
    let data: ITotalValuesServicePricesDTO;

    beforeAll(() => {
      data = {
        cityId: city.idNav,
        totalFees: 100,
        totalCosts: 20,
        total: 120
      };
    });

    it('should be able to create services with the correct parameters', async () => {
      const createServiceNetOffice = await serviceService.createServiceNetOffice(
        user.idNav,
        service.idNav,
        data
      );

      expect(createServiceNetOffice).toStrictEqual(
        expect.objectContaining({
          companyId: company.id,
          userId: user.id,
          serviceId: service.id,
          user: expect.objectContaining({
            id: user.id,
            name: user.name,
            email: user.email,
            company: expect.objectContaining({
              id: company.id,
              name: company.name
            })
          }),
          service: expect.objectContaining({
            id: service.id,
            title: service.title
          }),
          total: data.total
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
        ticketId: createServiceNetOffice.idNav,
        service: {
          title: service.title,
          externalId: service.externalId,
          serviceItems: [{ title: serviceItem.title, externalId: serviceItem.externalId }]
        },
        totalFees: data.totalFees,
        totalCosts: data.totalCosts,
        total: data.total
      });
    });

    it('should not be able to create services with non-existent user', async () => {
      expect.assertions(2);

      try {
        await serviceService.createServiceNetOffice('non-existing-user-id', service.idNav, data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'User with id = non-existing-user-id not found');
      }
    });

    it('should not be able to create services with non-existent service', async () => {
      expect.assertions(2);

      try {
        await serviceService.createServiceNetOffice(user.idNav, 'non-existing-service-id', data);
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Service with id = non-existing-service-id not found'
        );
      }
    });

    it('should not be able to create services with non-existent city', async () => {
      expect.assertions(2);

      try {
        await serviceService.createServiceNetOffice(user.idNav, service.idNav, {
          ...data,
          cityId: 'non-existing-city-id'
        });
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty('message', 'City with id = non-existing-city-id not found');
      }
    });
  });

  describe('createProjectAndTicketNetOffice', () => {
    let data: {
      projectTitle: string;
      companyExternalId: string;
      serviceTitle: string;
    };

    beforeAll(() => {
      data = {
        projectTitle: `${company.externalId} - ${company.name} - ${service.title}`,
        companyExternalId: company.externalId,
        serviceTitle: service.title
      };
    });

    it('should be able to create project and ticket in netOffice with the correct parameters', async () => {
      const addProjectMock = jest.spyOn(projectNetOfficeJob, 'AddProject');
      const projectCreated = {
        response: 'Sucesso',
        id: '1'
      };
      addProjectMock.mockResolvedValue(projectCreated);

      const addTicketMock = jest.spyOn(ticketNetOfficeJob, 'AddTicket');
      const ticketCreated = {
        // eslint-disable-next-line camelcase
        id_ticket: '1',
        protocolo: '123',
        resposta: 'Sucesso'
      };
      addTicketMock.mockResolvedValue(ticketCreated);

      const createProjectAndTicketNetOffice =
        await serviceService.createProjectAndTicketNetOffice(data);

      expect(createProjectAndTicketNetOffice).toStrictEqual(expect.objectContaining(ticketCreated));
      expect(projectNetOfficeJob.AddProject).toHaveBeenCalledTimes(1);
      expect(projectNetOfficeJob.AddProject).toHaveBeenCalledWith({
        title: data.projectTitle,
        companyId: data.companyExternalId
      });
      expect(ticketNetOfficeJob.AddTicket).toHaveBeenCalledTimes(1);
      expect(ticketNetOfficeJob.AddTicket).toHaveBeenCalledWith({
        subject: 'Pedido Online',
        description: data.serviceTitle,
        companyId: Number(data.companyExternalId),
        projectId: Number(projectCreated.id)
      });
    });
  });
});
