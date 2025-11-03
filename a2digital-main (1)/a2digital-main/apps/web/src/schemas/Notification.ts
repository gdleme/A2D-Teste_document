export interface Notification {
  id: string;
  title: string;
  content: string;
  viewed: boolean;
  created_at: Date;
  updated_at: Date;
}

export type NotificationsContextType = {
  unreadNotificationsQuantity: number;
  unreadNotifications: object[];
  setUnreadNotificationsQuantity: React.Dispatch<React.SetStateAction<number>>;
  setUnreadNotifications: React.Dispatch<React.SetStateAction<object[]>>;
};
