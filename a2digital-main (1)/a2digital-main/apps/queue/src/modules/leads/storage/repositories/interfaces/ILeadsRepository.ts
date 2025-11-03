import type { Lead } from 'database';
import type { UpdateLeadDTO } from '../../dto';

export interface ILeadsRepository {
  updateLead: (data: UpdateLeadDTO) => Promise<Lead>;
  findPendingLeads: () => Promise<Lead[]>;
  findLead: (leadlId: number) => Promise<Lead>;
}
