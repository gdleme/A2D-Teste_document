/* eslint-disable camelcase */
import type { ICreateTicketNetOfficeDTO } from 'src/modules/tasks/dtos';
import type { ICreateKitNetOfficeDTO, IListKitsDTO, IListServiceItemsDTO } from '../../dtos';
import type { Kit } from '../../entities/Kit';

export class KitFormatter {
  public handleListNames(data: Pick<Kit, 'idNav' | 'title'>[]): IListKitsDTO[] {
    return data.map((item) => ({
      id: item.idNav,
      title: item.title
    }));
  }

  public handleListServiceItemsNames(data: Kit): IListServiceItemsDTO[] {
    return data.serviceItems.map((item) => ({
      id: item.idNav,
      title: item.title,
      external_id: item.externalId,
      service_item_prices: item.serviceItemPrices?.map((serviceItemPrice) => ({
        id: serviceItemPrice.idNav,
        price: serviceItemPrice.price
      })),
      service_item_costs: item.serviceItemCosts?.map((serviceItemCost) => ({
        id: serviceItemCost.idNav,
        title: serviceItemCost.title,
        external_id: serviceItemCost.externalId,
        service_item_cost_prices: serviceItemCost.serviceItemCostPrices?.map(
          (serviceItemCostPrice) => ({
            id: serviceItemCostPrice.idNav,
            price: serviceItemCostPrice.price
          })
        )
      }))
    }));
  }

  public createTicket(data: ICreateTicketNetOfficeDTO): ICreateKitNetOfficeDTO {
    return {
      id: data.id_ticket,
      protocol: data.protocolo
    };
  }
}
