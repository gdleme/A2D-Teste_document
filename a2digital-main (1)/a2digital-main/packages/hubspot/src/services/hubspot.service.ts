import { createHmac, timingSafeEqual } from 'node:crypto';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { type AxiosInstance } from 'axios';
import { HubspotIntegrationStatus, PrismaClient } from 'database';

/**
 * Tipos de eventos do HubSpot que podemos processar
 */
export enum HubspotEventType {
  DEAL_CLOSED_WON = 'DEAL_CLOSED_WON',
  DEAL_AMOUNT_CHANGED = 'DEAL_AMOUNT_CHANGED'
}

/**
 * Interface para o payload do webhook do HubSpot
 */
export interface HubspotWebhookPayload {
  eventId: string;
  subscriptionId: string;
  portalId: number;
  appId: number;
  occurredAt: number;
  subscriptionType: string;
  attemptNumber: number;
  objectId: number;
  propertyName?: string;
  propertyValue?: string;
  changeSource?: string;
}
/**
 * Interface para os dados do negócio do HubSpot
 */
export interface HubspotDeal {
  id: number;
  properties: HubspotDealProperties;
  createdAt: Date;
  updatedAt: Date;
  associations: {
    'line itens': HubspotAssociations;
    companies: HubspotAssociations;
    contacts: HubspotAssociations;
  };
}
/**
 * Interface para associacoes do HubSpot
 */
export interface HubspotAssociations {
  results: [
    {
      id: number;
      type: string;
    }
  ];
}

/**
 * Interface para as propriedades  do negócio do HubSpot
 */
export interface HubspotDealProperties {
  amount?: string;
  closedate?: string;
  createdate?: string;
  dealname?: string;
  dealstage?: string;
  hubspot_owner_id?: string;
  url_orcamento?: string | null;
  amount_in_home_currency?: string;
  e_mail_do_proprietario_do_negocio?: string;
  pipeline?: string;
  [key: string]: string | undefined;
}

/**
 * Interface para os dados da empresa do HubSpot
 */
export interface HubspotCompanyProperties {
  name?: string;
  domain?: string;
  industry?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  [key: string]: string | undefined;
}

/**
 * Interface para os dados do contato do HubSpot
 */
export interface HubspotContactProperties {
  email?: string;
  firstname?: string;
  lastname?: string;
  phone?: string;
  jobtitle?: string;
  company?: string;
  [key: string]: string | undefined;
}

export interface HubspotLineItem {
  id: string;
  properties: {
    amount?: string;
    createdate?: string;
    hs_lastmodifieddate?: string;
    hs_object_id?: string;
    id_netoffice?: string | null;
    name?: string;
    nome_do_combo?: string;
    price?: string;
    hs_discount_percentage?: string;
    quantidade_combo?: string;
    cidade?: string;
    estado?: string;
    [key: string]: string | undefined | null;
  };
  createdAt: string;
  updatedAt: string;
  archived: boolean;
}

@Injectable()
export class HubspotService {
  private readonly logger = new Logger(HubspotService.name);
  private readonly clientSecret: string;
  private readonly apiKey: string;
  private readonly apiClient: AxiosInstance;
  private readonly baseUrl: string = 'https://api.hubapi.com';
  private readonly prisma: PrismaClient;

  constructor(
    @Inject(ConfigService)
    private readonly configService: ConfigService
  ) {
    this.clientSecret = this.configService.get<string>('HUBSPOT_CLIENT_SECRET') || '';

    this.apiKey = this.configService.get<string>('HUBSPOT_API_KEY') || '';

    if (!this.clientSecret) {
      this.logger.warn('Client secret não configurado');
    } else {
      // Log para verificar se o client secret está sendo carregado corretamente
      // Mostra apenas os primeiros 4 caracteres por segurança
      const maskedSecret = `${this.clientSecret.substring(0, 4)}****`;
      this.logger.log(`Client secret configurado: ${maskedSecret}`);
    }

    if (!this.apiKey) {
      this.logger.warn('API key não configurada');
    } else {
      // Log para verificar se a API key está sendo carregada corretamente
      // Mostra apenas os primeiros 4 caracteres por segurança
      const maskedApiKey = `${this.apiKey.substring(0, 4)}****`;
      this.logger.log(`API key configurada: ${maskedApiKey}`);
    }

    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`
      }
    });

    // Inicializar o cliente Prisma
    this.prisma = new PrismaClient();
  }

  /**
   * Verifica se o client secret está configurado
   * @returns boolean indicando se o client secret está configurado
   */
  isClientSecretConfigured(): boolean {
    return !!this.clientSecret && this.clientSecret.length > 0;
  }

  /**
   * Valida a assinatura do webhook do HubSpot
   * @param signature Assinatura recebida no header
   * @param signatureVersion Versão da assinatura
   * @param requestBody Corpo da requisição como string
   * @param method Método HTTP da requisição
   * @param uri URI completa da requisição
   * @param timestamp Timestamp da requisição
   * @returns boolean indicando se a assinatura é válida
   */
  validateWebhookSignature(
    signature: string,
    signatureVersion: string,
    requestBody: string,
    method = 'POST',
    uri = '',
    timestamp = ''
  ): boolean {
    if (!signature) {
      this.logger.warn('Assinatura não fornecida no header');
      return false;
    }

    if (!this.clientSecret) {
      this.logger.error('Client secret não disponível para validação');
      return false;
    }

    try {
      // Seguindo exatamente a documentação do Hubspot para validação V3
      // https://developers.hubspot.com/docs/guides/apps/authentication/validating-requests#validate-the-v3-request-signature

      if (signatureVersion === 'v3') {
        if (!timestamp) {
          this.logger.warn('Timestamp ausente para validação v3');
          return false;
        }

        // Verificar se o timestamp não é muito antigo (10 minutos)
        const MAX_ALLOWED_TIMESTAMP = 10 * 60 * 1000; // 10 minutos em milissegundos
        const currentTime = Date.now();
        const requestTime = Number.parseInt(timestamp);

        if (Number.isNaN(requestTime)) {
          this.logger.warn(`Timestamp inválido: ${timestamp}`);
          return false;
        }

        if (currentTime - requestTime > MAX_ALLOWED_TIMESTAMP) {
          this.logger.warn(
            `Timestamp inválido: ${timestamp}, diferença: ${currentTime - requestTime}ms`
          );
          return false;
        }

        // Construir a string de origem para o HMAC conforme a documentação
        const sourceString = `${method}${uri}${requestBody}${timestamp}`;

        // Calcular o HMAC
        const hmac = createHmac('sha256', this.clientSecret);
        hmac.update(sourceString);

        // Para v3, a assinatura é em Base64
        const calculatedSignature = hmac.digest('base64');

        // Comparação direta para assinaturas Base64
        return calculatedSignature === signature;
      } else {
        this.logger.warn(`Versão de assinatura não suportada: ${signatureVersion}. Use v3.`);
        return false;
      }
    } catch (error) {
      this.logger.error(`Erro ao validar assinatura: ${error.message}`, error.stack);
      return false;
    }
  }

  /**
   * Identifica o tipo de evento com base no payload do webhook
   * @param payload Payload do webhook
   * @returns Tipo de evento correspondente ou undefined se o evento não é suportado
   */
  identifyEventType(payload: HubspotWebhookPayload): HubspotEventType | undefined {
    switch (payload.subscriptionType) {
      case 'deal.propertyChange':
        if (payload.propertyName === 'dealstage' && payload.propertyValue === 'closedwon') {
          return HubspotEventType.DEAL_CLOSED_WON;
        }
        if (payload.propertyName === 'amount' && payload.changeSource === 'QUOTES') {
          return HubspotEventType.DEAL_AMOUNT_CHANGED;
        }
        return undefined;

      default:
        return undefined;
    }
  }

  /**
   * Processa um webhook do HubSpot
   * @param payload Payload do webhook
   */
  async processWebhook(payload: HubspotWebhookPayload): Promise<void> {
    try {
      this.logger.log(`Processando webhook: ${JSON.stringify(payload)}`);

      // Identificar o tipo de evento
      const eventType = this.identifyEventType(payload);

      if (!eventType) {
        this.logger.log(`Evento não suportado: ${payload.subscriptionType}`);
        return;
      }

      await this.prisma.hubspotIntegration.upsert({
        where: { eventId: payload.eventId.toString() },
        update: {},
        create: {
          eventId: payload.eventId.toString(),
          eventType: eventType ? eventType : payload.subscriptionType,
          payload: payload as any,
          status: HubspotIntegrationStatus.PENDING
        }
      });
    } catch (error) {
      this.logger.error(`Erro ao processar webhook: ${error.message}`, error.stack);
      return;
    }
  }

  /**
   * Obtém um negócio pelo ID
   * @param dealId ID do negócio
   * @returns Dados do negócio
   */
  async getDealById(dealId: number): Promise<HubspotDeal> {
    try {
      const response = await this.apiClient.get(
        `/crm/v3/objects/deals/${dealId}?associations=line_items,companies,contacts&properties=cnpj,forma_de_pagamento,dealname,tiquete_automatico_,numero_do_ged,url_orcamento,e_mail_do_proprietario_do_negocio,amount_in_home_currency,closedate`
      );

      return response.data;
    } catch (error) {
      this.logger.error(`Erro ao obter negócio ${dealId}: ${error.message}`, error.stack);

      throw error;
    }
  }

  /**
   * Obtém uma empresa pelo ID
   * @param companyId ID da empresa
   * @returns Dados da empresa
   */
  async getCompanyById(
    companyId: number
  ): Promise<{ id: number; properties: HubspotCompanyProperties }> {
    try {
      const response = await this.apiClient.get(`/crm/v3/objects/companies/${companyId}`);

      return response.data;
    } catch (error) {
      this.logger.error(`Erro ao obter empresa ${companyId}: ${error.message}`, error.stack);

      throw error;
    }
  }

  /**
   * Obtém um contato pelo ID
   * @param contactId ID do contato
   * @returns Dados do contato
   */
  async getContactById(
    contactId: number
  ): Promise<{ id: number; properties: HubspotContactProperties }> {
    try {
      const response = await this.apiClient.get(`/crm/v3/objects/contacts/${contactId}`);

      return response.data;
    } catch (error) {
      this.logger.error(`Erro ao obter contato ${contactId}: ${error.message}`, error.stack);

      throw error;
    }
  }

  /**
   * Obtém as empresas associadas a um negócio
   * @param dealId ID do negócio
   * @returns Lista de empresas associadas
   */
  async getCompaniesByDealId(
    dealId: number
  ): Promise<{ id: number; properties: HubspotCompanyProperties }[]> {
    try {
      const response = await this.apiClient.get(
        `/crm/v3/objects/deals/${dealId}/associations/companies`
      );

      const companyIds = response.data.results.map((result) => result.id);
      const companies = [];

      for (const companyId of companyIds) {
        const company = await this.getCompanyById(companyId);
        companies.push(company);
      }

      return companies;
    } catch (error) {
      this.logger.error(
        `Erro ao obter empresas do negócio ${dealId}: ${error.message}`,
        error.stack
      );

      throw error;
    }
  }

  /**
   * Obtém os contatos associados a um negócio
   * @param dealId ID do negócio
   * @returns Lista de contatos associados
   */
  async getContactsByDealId(
    dealId: number
  ): Promise<{ id: number; properties: HubspotContactProperties }[]> {
    try {
      const response = await this.apiClient.get(
        `/crm/v3/objects/deals/${dealId}/associations/contacts`
      );

      const contactIds = response.data.results.map((result) => result.id);
      const contacts = [];

      for (const contactId of contactIds) {
        const contact = await this.getContactById(contactId);
        contacts.push(contact);
      }

      return contacts;
    } catch (error) {
      this.logger.error(
        `Erro ao obter contatos do negócio ${dealId}: ${error.message}`,
        error.stack
      );

      throw error;
    }
  }

  /**
   * Obtém um line item pelo ID
   * @param lineItemId ID do line item
   * @returns Dados do line item
   */
  async getLineItemById(lineItemId: string): Promise<HubspotLineItem> {
    try {
      const response = await this.apiClient.get(
        `/crm/v3/objects/line_items/${lineItemId}?properties=nome_do_combo,quantidade_combo,quantity,amount,title,name,price,id_netoffice,cidade,estado,hs_discount_percentage`
      );

      return response.data;
    } catch (error) {
      this.logger.error(`Erro ao obter line item ${lineItemId}: ${error.message}`, error.stack);

      throw error;
    }
  }
}
