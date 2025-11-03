import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import type { Queue } from 'bullmq';
import {
  EClassification,
  EPaymentMethod,
  type IOrderCreateSuccessDataInNetOffice,
  NetOfficeCustomService
} from 'netoffice_custom';
import type { IOrdersRepository } from 'src/modules/orders/repositories/OrdersRepository/IOrders.repository';
import type { IOrderService } from '../interfaces/IOrder.service';

@Injectable()
export class OrderService implements IOrderService {
  constructor(
    @Inject('IOrdersRepository')
    private readonly ordersRepository: IOrdersRepository,
    @Inject(NetOfficeCustomService)
    private readonly netofficeCustomService: NetOfficeCustomService,
    @InjectQueue('CreateOrderOnNetOffice')
    private readonly createOrderOnNetOfficeQueue: Queue,
    @Inject('NOTIFICATIONS_SERVICE')
    private readonly client: ClientProxy
  ) {}

  public async createOrderOnNetOfficeConnector() {
    const orders = await this.ordersRepository.findAllByNetofficeIntegrationFalse();

    for (const order of orders) {
      await this.createOrderOnNetOfficeQueue.add('CreateOrderOnNetOffice', {
        orderId: order.idNav
      });
    }
  }

  public async createOrderOnNetOffice(
    orderId: string
  ): Promise<IOrderCreateSuccessDataInNetOffice> {
    const order = await this.ordersRepository.findByIdNav(orderId);

    if (!order.netofficeIntegration) {
      const createOrderOnNetOffice = await this.netofficeCustomService.createOrder({
        external_id: order.id,
        external_source: 'portal-a2',
        customer_id: Number(order.company.externalId),
        ged_id: null,
        ged_name: `[${order.company.name.replace(/[^\d]/g, '')}/${order.company.externalId}] - ${order.kit.title}`,
        title: order.kit.title,
        description: null,
        name: order.user.name,
        email: order.user.email,
        cnpj_payer: null,
        corporate_name_payer: null,
        payment_conditions: 'A2-Digital',
        additional_payment_information: '',
        payment_method: EPaymentMethod.SPOT,
        classification: EClassification.CLIENT,
        scope_proposal: 'Escopo',
        related_areas_tags: [],
        deliberations: [
          {
            name: order.kit.title,
            services: order.orderItems.map((orderItem) => ({
              code: orderItem.serviceItem.externalId,
              city: order.city.name,
              state: order.city.state.name,
              quantity: 1,
              value: orderItem.total,
              costs_value: orderItem.orderItemCosts.reduce((accumulator, currentValue) => {
                return accumulator + currentValue.total;
              }, 0)
            }))
          }
        ]
      });

      await this.ordersRepository.updateNetOfficeIntegration(order.idNav);

      this.client.emit('newService', {
        user: {
          name: order.user.name,
          email: order.user.email,
          company: {
            name: order.company.name,
            externalId: order.company.externalId
          }
        },
        ticketId: createOrderOnNetOffice.body.commercial_ticket.id,
        service: {
          title: order.kit.title,
          externalId: order.kit.externalId,
          serviceItems: order.orderItems.map((item) => ({
            title: item.serviceItem.title,
            externalId: item.serviceItem.externalId
          }))
        },
        totalFees: order.orderItems.reduce((accumulator, currentValue) => {
          return accumulator + currentValue.total;
        }, 0),
        totalCosts: order.orderItems
          .flatMap((orderItem) => orderItem.orderItemCosts)
          .reduce((accumulator, currentValue) => {
            return accumulator + currentValue.total;
          }, 0),
        total: order.total
      });

      return createOrderOnNetOffice.body;
    }
  }
}
