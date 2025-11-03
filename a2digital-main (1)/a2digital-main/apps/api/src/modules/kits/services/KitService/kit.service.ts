import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { ICreateOrderItemDTO } from 'src/modules/orders/dtos';
import type { Order } from 'src/modules/orders/entities';
import type { IOrderItemsRepository } from 'src/modules/orders/repositories';
import type { IOrdersRepository } from 'src/modules/orders/repositories/OrdersRepository/IOrders.repository';
import type { ICompanyPriceTableRepository } from 'src/modules/priceTable/repositories/CompanyPriceTableRepository/ICompanyPriceTable.repository';
import type { IPriceTableRepository } from 'src/modules/priceTable/repositories/PriceTableRepository/IPriceTable.repository';
import type { ICreateProjectNetOfficeJobDTO } from 'src/modules/projects/dtos';
import { ProjectNetOfficeJob } from 'src/modules/projects/jobs/projectNetOffice.job';
import type {
  ICreateTicketNetOfficeDTO,
  ICreateTicketNetOfficeJobDTO
} from 'src/modules/tasks/dtos';
import { TicketNetOfficeJob } from 'src/modules/tasks/jobs/ticketNetOffice.job';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { ICreateOtherKitDTO, ITotalValuesKitPricesDTO } from '../../dtos';
import type { Kit } from '../../entities/Kit';
import type { IKitRepository } from '../../repositories';

@Injectable()
export class KitService {
  constructor(
    @Inject('IKitRepository')
    private readonly kitRepository: IKitRepository,
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository,
    @Inject('IPriceTableRepository')
    private priceTableRepository: IPriceTableRepository,
    @Inject('ICompanyPriceTableRepository')
    private companyPriceTableRepository: ICompanyPriceTableRepository,
    @Inject(ProjectNetOfficeJob)
    private projectNetOfficeJob: ProjectNetOfficeJob,
    @Inject(TicketNetOfficeJob)
    private ticketNetOfficeJob: TicketNetOfficeJob,
    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy,
    @Inject('IOrdersRepository')
    private readonly ordersRepository: IOrdersRepository,
    @Inject('IOrderItemsRepository')
    private readonly orderItemsRepository: IOrderItemsRepository
  ) {}

  public async findAll(): Promise<Pick<Kit, 'idNav' | 'title'>[]> {
    const kits = await this.kitRepository.findAll();

    return kits;
  }

  public async findByCityId(cityId: string): Promise<Pick<Kit, 'idNav' | 'title'>[]> {
    const city = await this.citiesRepository.findByIdNav(cityId);

    if (!city) {
      throw new NotFoundException(`City with id = ${cityId} not found`);
    }

    const kits = await this.kitRepository.findAll({ cityId: city.id });

    return kits;
  }

  public async findByKitId(kitId: string, userId: string, cityId: string): Promise<Kit> {
    const [user, city] = await Promise.all([
      this.usersRepository.findUserById(userId),
      this.citiesRepository.findByIdNav(cityId)
    ]);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    if (!city) {
      throw new NotFoundException(`City with id = ${cityId} not found`);
    }

    const companyPriceTable = await this.companyPriceTableRepository.findByCompanyId(
      user.companyId
    );

    const priceTable = await this.priceTableRepository.findByTitle('standard');

    const kit = await this.kitRepository.findByKitIdWithServiceItems(
      kitId,
      priceTable?.id,
      companyPriceTable?.priceTableId || null,
      city
    );

    if (!kit) {
      throw new NotFoundException(`Service with id = ${kitId} not found`);
    }

    return kit;
  }

  public async createOtherKitNetOffice(userId: string, data: ICreateOtherKitDTO): Promise<void> {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    this.client.emit('newService', {
      user,
      ticketId: 'other_services',
      description: data.description,
      cityName: data.cities.label
    });
  }

  public async createKitNetOffice(
    userId: string,
    kitId: string,
    data: ITotalValuesKitPricesDTO
  ): Promise<Order> {
    const [user, kit, city] = await Promise.all([
      this.usersRepository.findUserById(userId),
      this.kitRepository.findById(kitId),
      this.citiesRepository.findByIdNav(data.cityId)
    ]);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    if (!kit) {
      throw new NotFoundException(`Service with id = ${kitId} not found`);
    }

    if (!city) {
      throw new NotFoundException(`City with id = ${data.cityId} not found`);
    }

    const [kitAndItems, order] = await Promise.all([
      this.findByKitId(kitId, userId, data.cityId),
      this.ordersRepository.create({
        companyId: user.companyId,
        userId: user.id,
        kitId: kit.id,
        cityId: city.id,
        total: data.total
      })
    ]);

    const createOrderItems: ICreateOrderItemDTO[] = kitAndItems.serviceItems.map((serviceItem) => ({
      orderId: order.id,
      serviceItemId: serviceItem.id,
      total: serviceItem.serviceItemPrices.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.price;
      }, 0),
      cost: serviceItem.serviceItemPrices.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.cost;
      }, 0),
      orderItemCosts: serviceItem.serviceItemCosts.map((serviceItemCost) => ({
        serviceItemCostId: serviceItemCost.id,
        total: serviceItemCost.serviceItemCostPrices.reduce((accumulator, currentValue) => {
          return accumulator + currentValue.price;
        }, 0)
      }))
    }));

    for await (const orderItemData of createOrderItems) {
      await this.orderItemsRepository.create(orderItemData);
    }

    return {
      ...order,
      user: user,
      kit: kit
    };
  }

  public async createProjectAndTicketNetOffice(data: {
    projectTitle: string;
    companyExternalId: string;
    serviceTitle: string;
  }): Promise<ICreateTicketNetOfficeDTO> {
    const createProjectNetOfficeParams: ICreateProjectNetOfficeJobDTO = {
      title: data.projectTitle,
      companyId: data.companyExternalId
    };

    const projectNetOffice = await this.projectNetOfficeJob.AddProject(
      createProjectNetOfficeParams
    );

    const projectId = Number(projectNetOffice.id);

    const createTicketNetOfficeParams: ICreateTicketNetOfficeJobDTO = {
      subject: 'Pedido Online',
      description: data.serviceTitle,
      companyId: Number(data.companyExternalId),
      projectId
    };

    return this.ticketNetOfficeJob.AddTicket(createTicketNetOfficeParams);
  }
}
