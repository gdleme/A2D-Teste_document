import type { HubspotDealOwner as HubSpotDealOwner } from 'database';

export const IHubSpotDealOwnersRepositoryToken = Symbol('IHubSpotDealOwnersRepository');

export interface IHubSpotDealOwnersRepository {
  findAllByExternalId(dealId: string): Promise<HubSpotDealOwner[]>;
}
