import { HubspotService } from '@a2digital/hubspot';
import { InjectQueue } from '@nestjs/bullmq';
import { ConflictException, Inject, Injectable, Logger } from '@nestjs/common';
import type { Job, Queue } from 'bullmq';
import type { HubspotIntegration } from 'database';
import { EClassification, EPaymentMethod, NetOfficeCustomService } from 'netoffice_custom';
import type { ICompany } from 'src/modules/netOffice/dtos';
import type { IApiProvider } from 'src/shared/providers/APIs/models/IApiProvider';
import type { IHubspotIntegrationsRepository } from '../../../storage/repositories/interfaces/IHubspotIntegrationsRepository';
import type { IHubspotIntegrationService } from '../interfaces/IHubspotIntegrationService';

@Injectable()
export class HubspotIntegrationService implements IHubspotIntegrationService {
  private readonly logger = new Logger(HubspotIntegrationService.name);
  private currentJob: Job | null = null;
  private owner: { name: string; email: string } = null;

  constructor(
    @Inject('IHubspotIntegrationsRepository')
    private readonly hubspotIntegrationsRepository: IHubspotIntegrationsRepository,
    @InjectQueue('ProcessHubspotIntegration')
    private readonly processHubspotIntegrationQueue: Queue,
    @Inject(HubspotService)
    private readonly hubspotService: HubspotService,
    @Inject('IApiProvider')
    private readonly apiProvider: IApiProvider,
    @Inject(NetOfficeCustomService)
    private readonly netOfficeCustomService: NetOfficeCustomService
  ) {}

  private log(message: string, data?: any) {
    this.logger.log(message);
    if (this.currentJob) {
      this.currentJob.updateProgress({ message });
      if (data) {
        this.currentJob.log(`${message}: ${JSON.stringify(data, null, 2)}`);
      } else {
        this.currentJob.log(message);
      }
    }
  }

  private warn(message: string) {
    this.logger.warn(message);
    if (this.currentJob) {
      this.currentJob.log(`⚠️ WARN: ${message}`);
    }
  }

  private error(message: string, error: any) {
    this.logger.error(message, error);
    if (this.currentJob) {
      this.currentJob.log(`❌ ERROR: ${message}`);
      if (error) {
        this.currentJob.log(`Error details: ${JSON.stringify(error, null, 2)}`);
      }
    }
  }

  private standardizeCNPJ(cnpj: string): string {
    const numbersOnly = cnpj.replace(/\D/g, '');
    return numbersOnly.padStart(14, '0');
  }

  private convertStateNameToUF(stateName: string | undefined): string {
    const stateMap = {
      acre: 'AC',
      alagoas: 'AL',
      amapá: 'AP',
      amazonas: 'AM',
      bahia: 'BA',
      ceará: 'CE',
      'distrito federal': 'DF',
      'espírito santo': 'ES',
      goiás: 'GO',
      maranhão: 'MA',
      'mato grosso': 'MT',
      'mato grosso do sul': 'MS',
      'minas gerais': 'MG',
      pará: 'PA',
      paraíba: 'PB',
      paraná: 'PR',
      pernambuco: 'PE',
      piauí: 'PI',
      'rio de janeiro': 'RJ',
      'rio grande do norte': 'RN',
      'rio grande do sul': 'RS',
      rondônia: 'RO',
      roraima: 'RR',
      'santa catarina': 'SC',
      'são paulo': 'SP',
      sergipe: 'SE',
      tocantins: 'TO'
    };

    if (!stateName) return 'SP';

    const normalizedState = stateName.toLowerCase().trim();
    return stateMap[normalizedState] || 'SP';
  }

  private async findOrCreateCustomer(cnpj: string): Promise<number> {
    this.log(`Consultando empresa com CNPJ ${cnpj} no NetOffice`);

    const response = await this.apiProvider.get<ICompany[]>('/GetClientes', {
      queryParams: { documento: cnpj }
    });

    this.log('Resposta da consulta de empresa:', response);

    if (
      Array.isArray(response.body) &&
      response.body.length > 0 &&
      !response.body[0]['error-number']
    ) {
      const company = response.body[0];
      const customerId = Number(company.id);
      this.log(`Empresa encontrada no NetOffice com ID: ${customerId}`);
      return customerId;
    }

    this.log('Empresa não encontrada no NetOffice. Criando novo cadastro...');
    const customerData = {
      cnpj_cpf: cnpj,
      paying_source: true,
      cycle_customer: true
    };

    this.log('Dados do cliente a ser criado:', customerData);
    const createResponse = await this.netOfficeCustomService.createCustomer(customerData);
    this.log('Resposta da criação do cliente:', createResponse);

    if (!createResponse.body?.id) {
      throw new Error('Falha ao criar cliente no NetOffice');
    }

    const customerId = createResponse.body.id;
    this.log(`Novo cliente criado no NetOffice com ID: ${customerId}`);
    return customerId;
  }

  private async processLineItems(dealData: any): Promise<
    Map<
      string,
      Array<{
        name: string;
        quantity: number;
        price: number;
        code: string;
        state: string;
        city: string;
      }>
    >
  > {
    const lineItemsAssociations = dealData.associations?.['line items']?.results || [];
    this.log(`Encontrados ${lineItemsAssociations.length} line items`);

    const lineItemsByCombo = new Map<
      string,
      Array<{
        name: string;
        quantity: number;
        price: number;
        code: string;
        state: string;
        city: string;
      }>
    >();

    for (const lineItem of lineItemsAssociations) {
      const lineItemData = await this.hubspotService.getLineItemById(lineItem.id);
      this.log('Dados do line item:', lineItemData);

      const comboName = lineItemData.properties.nome_do_combo || 'Outros Serviços';
      const comboQuantity = Number(lineItemData.properties.quantidade_combo) || 1;
      const quantity = Number(lineItemData.properties.quantity) || 1;
      const price = Number(lineItemData.properties.price) || 0;
      const discountPercentage = Number(lineItemData.properties.hs_discount_percentage) || 0;

      let finalPrice = price;
      if (discountPercentage > 0) {
        finalPrice = price * (1 - discountPercentage / 100);
      }

      const totalQuantity = comboQuantity * quantity;
      if (!lineItemsByCombo.has(comboName)) {
        lineItemsByCombo.set(comboName, []);
      }

      lineItemsByCombo.get(comboName)?.push({
        name: lineItemData.properties.name || '',
        quantity: totalQuantity,
        price: finalPrice,
        state: lineItemData.properties.estado || '',
        city: lineItemData.properties.cidade || '',
        code: lineItemData.properties.id_netoffice || ''
      });
    }

    return lineItemsByCombo;
  }

  private createOrderData(
    dealId: string,
    customerId: number,
    dealData: any,
    formaPagamento: string,
    lineItemsByCombo: Map<
      string,
      Array<{
        name: string;
        quantity: number;
        price: number;
        code: string;
        state: string;
        city: string;
      }>
    >
  ): any {
    return {
      external_id: dealId,
      external_source: 'Hubspot',
      customer_id: customerId,
      ged_name: dealData.properties?.dealname || 'Proposta Hubspot',
      ged_code: dealData.properties?.numero_do_ged || '',
      title: dealData.properties?.dealname || 'Proposta Hubspot',
      payment_conditions: formaPagamento,
      additional_payment_information: '',
      payment_method: this.mapPaymentMethod(formaPagamento),
      classification: EClassification.CLIENT,
      scope_proposal: dealData.properties?.dealname,
      name: this.owner.name,
      email: this.owner.email,
      deliberations: Array.from(lineItemsByCombo.entries()).map(([comboName, items]) => ({
        name: comboName,
        services: items.map((item) => ({
          id: item.code,
          state: this.convertStateNameToUF(item.state),
          city: item.city || 'São Paulo',
          quantity: item.quantity,
          costs_value: 0,
          value: item.price
        }))
      }))
    };
  }

  private async createOrder(orderData: any): Promise<void> {
    this.log('Criando ordem no NetOffice:', orderData);
    const createOrderResponse = await this.netOfficeCustomService.createOrder(orderData);
    this.log('Resposta da criação da ordem:', createOrderResponse);

    this.log(`Ordem criada com sucesso no NetOffice: ${createOrderResponse.message}`);
  }

  public async processPendingIntegrations(): Promise<void> {
    const pendingIntegrations = await this.hubspotIntegrationsRepository.findPendingIntegrations();

    for (const integration of pendingIntegrations) {
      await this.hubspotIntegrationsRepository.updateIntegrationStatus(
        integration.id,
        'PROCESSING'
      );

      await this.processHubspotIntegrationQueue.add('ProcessHubspotIntegration', integration);
    }
  }

  private async createDealOwner(data: {
    ownerName: string;
    externalId: string;
    ownerEmail: string;
  }) {
    this.log('Criando proprietário do negócio: ', data);
    await this.hubspotIntegrationsRepository.createDealOwner(data);
    this.log('Proprietário criado com sucesso');
  }

  private async createDeal(data: {
    externalId: string;
    approvedAt: Date;
    totalValue: number;
    documentUrl: string;
  }) {
    this.log('Criando negócio: ', data);
    await this.hubspotIntegrationsRepository.createDeal(data);
    this.log('Negócio criado com sucesso');
  }

  public async processIntegration(integration: HubspotIntegration, job?: Job): Promise<boolean> {
    try {
      this.currentJob = job || null;
      this.log(`Iniciando processamento da integração ${integration.id}`);

      const payload = integration.payload as any;
      const dealId = payload.objectId;

      this.log(`Buscando dados do negócio ${dealId} no Hubspot`);
      const dealData = await this.hubspotService.getDealById(dealId);
      this.log('Dados do negócio:', dealData);

      const cnpjOriginal = dealData.properties?.cnpj;
      const formaPagamento = dealData.properties?.forma_de_pagamento;

      if (!cnpjOriginal) {
        this.warn('CNPJ não encontrado nas propriedades do negócio');
        return false;
      }

      const cnpj = this.standardizeCNPJ(cnpjOriginal);
      this.log(`CNPJ original: ${cnpjOriginal}, CNPJ padronizado: ${cnpj}`);

      const contacts = dealData.associations?.contacts?.results || ([] as any[]);

      if (contacts.length > 0) {
        const dealToContacts =
          contacts.filter((contact) => contact.type === 'deal_to_contact') || [];

        await Promise.all(
          dealToContacts.map(async (dealToContact, index) => {
            if (dealToContact) {
              const contact = await this.hubspotService.getContactById(dealToContact.id);

              const ownerEmail = contact.properties.email;
              const ownerName = `${contact.properties.firstname} ${contact.properties.lastname}`;

              if (index === 0) {
                this.owner = { name: ownerName, email: ownerEmail };
              }

              await this.createDealOwner({
                externalId: String(dealId),
                ownerEmail: ownerEmail,
                ownerName: ownerName
              });
            }
          })
        );
      } else {
        this.warn('Nenhum contato encontrado para o deal');
        throw new ConflictException('Nenhum contato encontrado para o deal');
      }

      const customerId = await this.findOrCreateCustomer(cnpj);

      const lineItemsAssociations = dealData.associations?.['line items']?.results || [];
      if (lineItemsAssociations.length > 0) {
        const lineItemsByCombo = await this.processLineItems(dealData);
        const orderData = this.createOrderData(
          dealId,
          customerId,
          dealData,
          formaPagamento,
          lineItemsByCombo
        );
        await this.createOrder(orderData);
      } else {
        this.warn('Nenhum line item encontrado para o deal');
        return false;
      }

      await this.createDeal({
        externalId: String(dealId),
        approvedAt: new Date(dealData.properties.closedate),
        documentUrl: dealData.properties?.url_orcamento || '',
        totalValue: Number(dealData.properties.amount_in_home_currency || 0)
      });

      await this.hubspotIntegrationsRepository.updateIntegrationStatus(integration.id, 'COMPLETED');
      this.log(`Integração ${integration.id} processada com sucesso`);
      return true;
    } catch (error) {
      this.error(`Erro ao processar integração ${integration.id}:`, error);
      await this.hubspotIntegrationsRepository.updateIntegrationStatus(
        integration.id,
        'FAILED',
        error.message
      );
      return false;
    } finally {
      this.currentJob = null;
    }
  }

  private mapPaymentMethod(formaPagamento: string | undefined): EPaymentMethod {
    switch (formaPagamento) {
      case 'Parcelado':
        return EPaymentMethod.INSTALLMENTS;
      case 'À vista':
        return EPaymentMethod.IN_CASH;
      case 'Protocolo/ Registro':
        return EPaymentMethod.PROTOCOL;
      case 'Registro':
        return EPaymentMethod.REGISTRATION;
      case '50/50':
        return EPaymentMethod.FIFTY_FIFTY;
      case 'Conclusão do Projeto':
        return EPaymentMethod.CONCLUDED;
      case 'Spot':
        return EPaymentMethod.SPOT;
      default:
        return EPaymentMethod.SPOT;
    }
  }
}
