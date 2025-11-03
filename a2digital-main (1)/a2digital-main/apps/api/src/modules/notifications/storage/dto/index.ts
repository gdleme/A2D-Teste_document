export type CreateNotificationDTO = {
  title: string;
  content: string;
  destination: string;
};

export type UpdateNotificationDTO = {
  sent?: boolean;
  viewed?: boolean;
};

export interface newServiceNotificationsData {
  user: {
    name: string;
    email: string;
    company: {
      name: string;
      externalId: string;
    };
  };
  ticketId: string;
  service?: {
    title: string;
    externalId: string;
    serviceItems: {
      title: string;
      externalId: string;
    }[];
  };
  description?: string;
  cityName?: string;
  totalFees?: number;
  totalCosts?: number;
  total?: number;
}
