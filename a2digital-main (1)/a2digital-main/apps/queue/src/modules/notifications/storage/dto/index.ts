export type UpdateNotificationDTO = {
  id: number;
  sent: boolean;
};

export type ICreateNotificationDTO = {
  title: string;
  content: string;
  destination: string;
  sent?: boolean;
};
