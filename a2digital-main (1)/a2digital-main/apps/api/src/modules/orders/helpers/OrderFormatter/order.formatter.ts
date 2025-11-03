import type { IShowOrderDTO } from '../../dtos';
import type { Order } from '../../entities';

export class OrderFormatter {
  public handleOrder(data: Order): IShowOrderDTO {
    return {
      id: data.idNav,
      company: {
        id: data.user.company.idNav,
        name: data.user.company.name
      },
      user: {
        id: data.user.idNav,
        name: data.user.name,
        email: data.user.email
      },
      kit: {
        id: data.kit.idNav,
        title: data.kit.title
      },
      total: data.total,
      created_at: data.createdAt,
      updated_at: data.updatedAt
    };
  }
}
