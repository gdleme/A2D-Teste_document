import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  MethodNotAllowedException,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import axios, { type AxiosInstance } from 'axios';

export enum EPaymentMethod {
  SPOT = 'Spot',
  INSTALLMENTS = 'Em parcelas',
  IN_CASH = 'À vista',
  PROTOCOL = 'Protocolo',
  REGISTRATION = 'Registro',
  FIFTY_FIFTY = '50/50',
  CONCLUDED = 'Conclusão do Projeto'
}

export enum EClassification {
  LEAD = 'Lead',
  CLIENT = 'Cliente',
  SCOPE_CHANGE = 'Alteração de escopo'
}

export interface ICreateServiceInNetOffice {
  code: string;
  state: string;
  city: string;
  costs_value: number;
  quantity: number;
  value: number;
}

export interface ICreateDeliberationInNetOffice {
  name: string;
  services: ICreateServiceInNetOffice[];
}

export interface ICreateOrderInNetOffice {
  external_id: number;
  external_source: string;
  customer_id: number;
  ged_id?: number;
  ged_name?: string;
  title: string;
  description?: string;
  name: string;
  email: string;
  cnpj_payer?: string;
  corporate_name_payer?: string;
  payment_conditions: string;
  additional_payment_information: string;
  payment_method: EPaymentMethod;
  classification: EClassification;
  scope_proposal: string;
  related_areas_tags?: string[];
  deliberations: ICreateDeliberationInNetOffice[];
}

export interface IServiceCreationSuccessInNetOffice {
  service_id: number;
  code: string;
  state: string;
  city: string;
  costs_value: string;
  quantity: number;
  value: string;
  government_agency: string | null;
  checkouts: {
    [key: string]: boolean;
  };
}

export interface IDeliberationCreationSuccessInNetOffice {
  id: number;
  name: string;
  services: IServiceCreationSuccessInNetOffice[];
}

export interface IProposalCreationSuccessInNetOffice {
  id: number;
  create_date: string;
  customer_id: number;
  reference: string;
  title: string;
  total_value: number;
  seller: string;
  tags: string;
  status: string;
  sales_date: string;
  scope: null;
  deliberations: IDeliberationCreationSuccessInNetOffice[];
}

export interface IGedCreationSuccessInNetOffice {
  status: string;
  id: number;
  customer_code: string;
  case_code: string;
  case_name: string;
  title: string;
}

export interface ICommercialTicketCreationSuccessInNetOffice {
  id: number;
  protocol: string;
  create_date: string;
  reference: string;
  reference_id: number;
  customer_id: number;
  ged_id: number;
  opening_user: string;
  user: string;
  title: string;
  tags: string;
  category_id: number;
  template_id: number;
  status: string;
  closing_date: string;
  additional_fields: {
    [key: string]: string | null;
  };
}

export interface IOperationalTicketCreationSuccessInNetOffice {
  id: number;
  protocol: string;
  create_date: string;
  parent_id: number;
  reference: string;
  reference_id: number;
  customer_id: number;
  ged_id: number;
  opening_user: string;
  user: string;
  title: string;
  tags: string;
  category_id: number;
  template_id: number;
  status: string;
  closing_date: string | null;
  government_agency: string | null;
}

export interface IOrderCreateSuccessDataInNetOffice {
  proposal: IProposalCreationSuccessInNetOffice;
  ged: IGedCreationSuccessInNetOffice;
  commercial_ticket: ICommercialTicketCreationSuccessInNetOffice;
  operational_tickets: IOperationalTicketCreationSuccessInNetOffice[];
}

export interface IOrderCreationSuccessInNetOffice {
  endpoint: string;
  response: string;
  message: string;
  data: IOrderCreateSuccessDataInNetOffice;
}

export interface IOrderCreateSuccessResponseInNetOffice {
  body: IOrderCreateSuccessDataInNetOffice | null;
  statusCode: number;
  error: string | null;
  message: string | null;
}

export interface ICreateCustomerInNetOffice {
  name?: string;
  cnpj_cpf: string;
  type?: string;
  tax_regime?: string;
  address?: string;
  number?: number;
  complement?: string;
  neighborhood?: string;
  cep?: string;
  state?: string;
  city?: string;
  telephone?: string;
  cellphone?: string;
  email?: string;
  paying_source: boolean;
  records_team?: string;
  ged_number?: number;
  cycle_customer: boolean;
}

export interface ICustomerCreationSuccessInNetOffice {
  id: number;
  name: string;
  cnpj_cpf: string;
}

export interface ICustomerCreateSuccessResponseInNetOffice {
  body: ICustomerCreationSuccessInNetOffice | null;
  statusCode: number;
  error: string | null;
}

@Injectable()
export class NetOfficeCustomService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.API_NET_OFFICE_CUSTOM,
      headers: { Authorization: `Bearer ${process.env.TOKEN_NET_OFFICE_CUSTOM}` }
    });
  }

  private handleError(error: any) {
    if (error.response) {
      const { status, data, config } = error.response;
      const errorConfig = { url: config.url, baseURL: config.baseURL, method: config.method };
      const errorData = { ...data, config: errorConfig };

      switch (status) {
        case 400:
          throw new BadRequestException(errorData);
        case 401:
          throw new UnauthorizedException(errorData);
        case 403:
          throw new ForbiddenException(errorData);
        case 404:
          throw new NotFoundException(errorData);
        case 405:
          throw new MethodNotAllowedException(errorData);
        default:
          throw new InternalServerErrorException('Ocorreu um erro inesperado.');
      }
    }
    throw error;
  }

  private handleResponse(response: any) {
    if (response.data.response !== 'Success') {
      const errorConfig = {
        url: response.config.url,
        baseURL: response.config.baseURL,
        method: response.config.method
      };
      throw new BadRequestException({ ...response.data, config: errorConfig });
    }
    return response;
  }

  public async createOrder(
    data: ICreateOrderInNetOffice
  ): Promise<IOrderCreateSuccessResponseInNetOffice> {
    try {
      const response = await this.api.post('/Commercial', data);
      this.handleResponse(response);

      return {
        body: response.data.data,
        statusCode: response.status,
        error: null,
        message: response.data.message
      };
    } catch (error) {
      this.handleError(error);
    }
  }

  public async createCustomer(
    data: ICreateCustomerInNetOffice
  ): Promise<ICustomerCreateSuccessResponseInNetOffice> {
    try {
      const response = await this.api.post('/Customer?netdata=true', data);
      this.handleResponse(response);

      return {
        body: response.data.data,
        statusCode: response.status,
        error: null
      };
    } catch (error) {
      this.handleError(error);
    }
  }
}
