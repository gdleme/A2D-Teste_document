import type { NetOfficeIntegration } from 'database';
import type { UpdateNetOfficeIntegrationStatusDTO } from '../../dtos/UpdateNetOfficeIntegrationStatus.dto';

export const INetOfficeIntegrationsRepositoryToken = Symbol('INetOfficeIntegrationsRepository');

export interface INetOfficeIntegrationsRepository {
  findById(id: number): Promise<NetOfficeIntegration | null>;

  findByEventId(eventId: string): Promise<NetOfficeIntegration | null>;

  findPendingIntegrations(): Promise<NetOfficeIntegration[]>;

  updateIntegrationStatus(params: UpdateNetOfficeIntegrationStatusDTO): Promise<void>;
}
