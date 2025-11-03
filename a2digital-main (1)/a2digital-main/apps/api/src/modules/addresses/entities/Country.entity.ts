import type { State } from './State.entity';

export interface Country {
  id: number;
  idNav: string;
  name: string;
  states?: State[];
  createdAt: Date;
  updatedAt: Date;
}
