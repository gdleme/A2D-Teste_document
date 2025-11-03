import type { IOrderCreateSuccessDataInNetOffice } from 'netoffice_custom';

export interface IOrderService {
  createOrderOnNetOfficeConnector: () => Promise<void>;
  createOrderOnNetOffice: (orderId: string) => Promise<IOrderCreateSuccessDataInNetOffice>;
}
