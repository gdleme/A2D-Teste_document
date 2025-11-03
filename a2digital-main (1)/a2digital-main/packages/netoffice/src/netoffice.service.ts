import {
  BadRequestException,
  HttpStatus,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AxiosInstance } from 'axios';
import axios from 'axios';
import { NetOfficeIntegrationStatus, PrismaClient } from 'database';
import {
  type IApiProviderResponse,
  type IBusinessDTO,
  type ICompany,
  type INetOfficeService,
  type IParamsTicket,
  type IPendency,
  type IProject,
  type IRequestOptions,
  type ITicket,
  NetOfficeWebhookEventEnum,
  NetOfficeWebhookEventType,
  type NetOfficeWebhookPayload
} from './netoffice.interface';

@Injectable()
export class NetOfficeService implements INetOfficeService {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly prisma: PrismaClient;
  private readonly apiClient: AxiosInstance;
  private readonly logger = new Logger(NetOfficeService.name);

  constructor(
    @Inject(ConfigService)
    private readonly configService: ConfigService
  ) {
    this.baseUrl = this.configService.get<string>('API_NET_OFFICE') || '';
    this.apiKey = this.configService.get<string>('TOKEN_NET_OFFICE') || '';

    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        token: this.apiKey,
        'Content-Type': 'application/json'
      }
    });

    // Inicializar o cliente Prisma
    this.prisma = new PrismaClient();
  }

  private identifyEventType(payload: NetOfficeWebhookPayload): NetOfficeWebhookEventType {
    switch (payload.event) {
      case NetOfficeWebhookEventEnum.CUSTOMER:
        return NetOfficeWebhookEventType.CUSTOMER;
      case NetOfficeWebhookEventEnum.GED:
        return NetOfficeWebhookEventType.GED;
      case NetOfficeWebhookEventEnum.INVOICE:
        return NetOfficeWebhookEventType.INVOICE;
      case NetOfficeWebhookEventEnum.SERVICE:
        return NetOfficeWebhookEventType.SERVICE;
      case NetOfficeWebhookEventEnum.BUILDER_ADD:
        return NetOfficeWebhookEventType.BUILDER_ADD;
      case NetOfficeWebhookEventEnum.BUILDER_EDIT:
        return NetOfficeWebhookEventType.BUILDER_EDIT;
      case NetOfficeWebhookEventEnum.SERVICES_LOTE:
        return NetOfficeWebhookEventType.SERVICES_LOTE;
      default:
        return undefined;
    }
  }

  private identifyEventId(payload: NetOfficeWebhookPayload): string {
    switch (payload.event) {
      case NetOfficeWebhookEventEnum.INVOICE:
        return new Date().getTime().toString();

      default:
        return payload.data.id.toString();
    }
  }

  public async processWebhook(payload: NetOfficeWebhookPayload): Promise<void> {
    try {
      this.logger.log(`Processando webhook: ${JSON.stringify(payload)}`);

      // Identificar o tipo de evento
      const eventType = this.identifyEventType(payload);

      if (!eventType) {
        this.logger.log(`Evento não suportado: ${payload.event}`);
        return;
      }

      // Identificar o ID do evento
      const eventId = this.identifyEventId(payload);

      if (!eventId) {
        this.logger.log(`Evento sem ID: ${payload.event}`);
        return;
      }

      await this.prisma.netOfficeIntegration.upsert({
        where: { eventId: eventId },
        update: {
          eventId: eventId,
          eventType: eventType,
          payload: JSON.stringify(payload),
          status: NetOfficeIntegrationStatus.PENDING
        },
        create: {
          eventId: eventId,
          eventType: eventType,
          payload: JSON.stringify(payload),
          status: NetOfficeIntegrationStatus.PENDING
        }
      });
    } catch (error) {
      this.logger.error(`Erro ao processar webhook: ${error.message}`, error.stack);
      return;
    }
  }

  public standardizeCNPJ(cnpj: string): string {
    const numbersOnly = cnpj.replace(/\D/g, '');
    return numbersOnly.padStart(14, '0');
  }
  public async getCompanyById(id: string): Promise<INetOfficeService.ResultCompany> {
    const response = await this.getCompanies({ id });

    return response[0];
  }

  public async getCompanies(
    params: INetOfficeService.ParamsCompany
  ): Promise<INetOfficeService.ResultCompany[]> {
    const { id = '', document = '', limit = '', name = '' } = params || {};

    const response = await this.get<ICompany[]>('/GetClientes', {
      queryParams: {
        id,
        limit,
        documento: document,
        nome: name
      }
    });

    if (response.statusCode === 401) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.body.length > 0 && Number(response.body[0]['error-number']) === 404) {
      throw new NotFoundException('Company not found');
    }

    return response.body;
  }

  public async getProjectById(id: string): Promise<INetOfficeService.ProjectResult> {
    const response = await this.getProjects({ id });

    return response[0];
  }

  public async getProjects(
    params: INetOfficeService.ParamsProject
  ): Promise<INetOfficeService.ProjectResult[]> {
    const { id = '', companyId = '', title = '', doc = '' } = params || {};

    const response = await this.get<IProject[]>(
      `/WorkspaceGet?id=${id}&cliente_id=${companyId}&titulo=${title}&doc=${doc}`
    );

    if (response.statusCode === 401) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.body?.length === 0) {
      return null;
    }

    return response.body;
  }

  public async getTicketById(id: string): Promise<INetOfficeService.TicketResult> {
    const response = await this.getTickets({ id });

    return response[0];
  }

  public async getTickets(
    params?: INetOfficeService.TicketParams
  ): Promise<INetOfficeService.TicketResult[]> {
    const {
      id = '',
      companyId = '',
      limit = '',
      status = '',
      relacaoId = '',
      protocolo = '',
      refAbertura = '',
      canalAbertura = '',
      canalAberturaId = '',
      order = ''
    } = params || {};

    const response = await this.get<ITicket[]>(
      `/GetTickets?id=${id}&id_cliente=${companyId}&status=${status}&limit=${limit}&relacao_id=${relacaoId}&protocolo=${protocolo}&ref_abertura=${refAbertura}&canal_abertura=${canalAbertura}&canal_abertura_id=${canalAberturaId}&order=${order}`
    );

    if (response.statusCode === 401) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.statusCode === 400) {
      throw new BadRequestException('Bad Request');
    }

    if (response.body === null || !response.body[0]) {
      return null;
    }

    return response.body;
  }

  public async getBusiness(id: string): Promise<IBusinessDTO> {
    const response = await this.get<IBusinessDTO>(`/GetNegocios?id=${id}`);

    if (response.statusCode === 401) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (!response.body?.id) {
      return null;
    }

    return response.body;
  }

  public async getPendencies(ticketId: string): Promise<IPendency> {
    const response = await this.get<IPendency | null>(
      `/BuilderGetData?id=87&secao_pai_id=${ticketId}&secao_pai=os&sql=true`
    );

    if (!response.body.data) {
      return { data: [] };
    }

    if (response.statusCode === HttpStatus.UNAUTHORIZED) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.statusCode === HttpStatus.BAD_REQUEST) {
      throw new BadRequestException('Bad Request');
    }

    return response.body;
  }

  private async get<T>(
    resource: string,
    options?: IRequestOptions
  ): Promise<IApiProviderResponse<T>> {
    try {
      const response = await this.apiClient.get(resource, { params: { ...options?.queryParams } });

      if (response.data?.error === 'nao autorizado ') {
        return {
          body: {} as T,
          statusCode: 401,
          error: response.data.error
        };
      }

      return {
        body: response.data,
        statusCode: response.status,
        error: null
      };
    } catch (error: any) {
      return {
        body: {} as T,
        statusCode: error.response?.data.status,
        error: error.response?.data.error
      };
    }
  }
}
