import type { HubspotDealQuote as HubSpotDealQuote } from 'database';

export const IHubSpotDealQuotesRepositoryToken = Symbol('IHubSpotDealQuotesRepository');

export interface IHubSpotDealQuotesRepository {
  update(params: { id: number; documentUrl: string }): Promise<void>;
  findAllByExternalId(dealId: string): Promise<HubSpotDealQuote | null>;
}
