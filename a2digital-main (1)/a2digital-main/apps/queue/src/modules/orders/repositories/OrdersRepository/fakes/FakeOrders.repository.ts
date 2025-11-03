import { randomUUID } from 'crypto';
import { Inject } from '@nestjs/common';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { IStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/IStates.repository';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICreateOrderDTO } from 'src/modules/orders/dtos';
import type { Order } from 'src/modules/orders/entities';
import type { IServiceItemRepository, IServiceRepository } from 'src/modules/services/repositories';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { IOrderItemsRepository } from '../../OrderItemsRepository/IOrderItems.repository';
import type { IOrdersRepository } from '../IOrders.repository';

export class FakeOrdersRepository implements IOrdersRepository {
  constructor(
    @Inject('IUsersRepository') private usersRepository: IUsersRepository,
    @Inject('ICompaniesRepository') private companiesRepository: ICompaniesRepository,
    @Inject('IServiceRepository') private serviceRepository: IServiceRepository,
    @Inject('IServiceItemRepository') private serviceItemRepository: IServiceItemRepository,
    @Inject('IOrderItemsRepository') private orderItemsRepository: IOrderItemsRepository,
    @Inject('ICitiesRepository') private citiesRepository: ICitiesRepository,
    @Inject('IStatesRepository') private statesRepository: IStatesRepository
  ) {}

  private orders: Order[] = [];

  public async findAllByNetofficeIntegrationFalse(): Promise<Order[]> {
    return this.orders.filter((order) => order.netofficeIntegration === false);
  }

  public async findByIdNav(id: string): Promise<Order> {
    const order = this.orders.find((order) => order.idNav === id);

    const user = await this.usersRepository.findById(order.userId);
    const company = await this.companiesRepository.findById(order.companyId);
    const service = await this.serviceRepository.findById(order.kitId);
    const orderItems = await this.orderItemsRepository.findByOrderId(order.id);
    const serviceItems = await this.serviceItemRepository.findByServiceId(order.kitId);
    let city = await this.citiesRepository.findById(order.cityId);
    const state = await this.statesRepository.findById(city.stateId);

    city = Object.assign(city, { state });

    return Object.assign({
      ...order,
      city,
      orderItems: orderItems.map((orderItem) => ({
        ...orderItem,
        serviceItem: serviceItems.find((serviceItem) => serviceItem.id === orderItem.serviceItemId)
      })) }, { user, company, service });
  }

  public async updateNetOfficeIntegration(id: string): Promise<Order> {
    const findIndex = this.orders.findIndex((findOrder) => findOrder.idNav === id);

    if (findIndex < 0) return null;

    this.orders[findIndex] = Object.assign(this.orders[findIndex], { netofficeIntegration: true });

    return this.orders[findIndex];
  }

  public async create(data: ICreateOrderDTO): Promise<Order> {
    const currentDate = new Date();

    const order: Order = {
      id: this.orders.length + 1,
      idNav: randomUUID(),
      companyId: data.companyId,
      userId: data.userId,
      kitId: data.kitId,
      cityId: data.cityId,
      total: data.total,
      netofficeIntegration: false,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    this.orders.push(order);

    return order;
  }
}