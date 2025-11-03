import type { State } from './State.entity';

export interface City {
  id: number;
  idNav: string;
  name: string;
  stateId: number;
  state?: State;
  createdAt: Date;
  updatedAt: Date;
}
