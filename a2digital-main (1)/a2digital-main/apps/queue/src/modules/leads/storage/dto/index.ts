import type { Processings } from 'database';

export type UpdateLeadDTO = {
  id: number;
  status?: Processings;
  proposalNumber?: number;
};
