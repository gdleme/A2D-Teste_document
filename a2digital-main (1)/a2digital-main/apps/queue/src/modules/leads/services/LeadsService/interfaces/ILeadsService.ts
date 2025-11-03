import type { Lead } from 'database';
export interface ILeadsService {
  processPendingLeads: () => Promise<void>;
  setNotificationAsSent: (leadId: number) => Promise<Lead>;
}
