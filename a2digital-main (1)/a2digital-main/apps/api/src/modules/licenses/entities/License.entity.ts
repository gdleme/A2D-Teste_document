import type { Institution } from 'src/modules/institutions/entities/Institution.entity';

export interface License {
  id: number;
  idNav: string;
  title: string;
  phase?: string;
  institutionId?: number;
  institution?: Institution | null;
  daysBeforeNotification?: number[];
  createdAt: Date;
  updatedAt: Date;
}
