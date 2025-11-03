export const INetOfficeServiceToken = Symbol('INetOfficeService');

export enum NetOfficeWebhookEventEnum {
  GED = 'ged',
  SERVICE = 'service',
  INVOICE = 'invoice',
  CUSTOMER = 'customer',
  BUILDER_ADD = 'builder_add',
  BUILDER_EDIT = 'builder_edit',
  SERVICES_LOTE = 'services-lote'
}

export enum NetOfficeWebhookEventType {
  GED = 'GED',
  SERVICE = 'SERVICE',
  INVOICE = 'INVOICE',
  CUSTOMER = 'CUSTOMER',
  BUILDER_ADD = 'BUILDER_ADD',
  BUILDER_EDIT = 'BUILDER_EDIT',
  SERVICES_LOTE = 'SERVICES_LOTE'
}

export enum NetOfficeWebhookMethodEnum {
  CREATE = 'create',
  UPDATE = 'update'
}

export enum NetOfficeWebhookMethodType {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE'
}

export enum NetOfficeWebhookItemEnum {
  BUILDER_87 = 'builder-87',
  BUILDER_184 = 'builder-184'
}

export interface NetOfficeWebhookPayload {
  item_id?: number;
  data: Record<string, any>;
  item?: NetOfficeWebhookItemEnum;
  event: NetOfficeWebhookEventEnum;
  method: NetOfficeWebhookMethodEnum;
}

export interface INetOfficeService {
  standardizeCNPJ(cnpj: string): string;

  getCompanyById(id: string): Promise<ICompany>;
  getCompanies(params: INetOfficeService.ParamsCompany): Promise<INetOfficeService.ResultCompany[]>;

  processWebhook(payload: NetOfficeWebhookPayload): Promise<void>;

  getProjectById(id: string): Promise<INetOfficeService.ProjectResult>;
  getProjects(params: INetOfficeService.ParamsProject): Promise<INetOfficeService.ProjectResult[]>;

  getTicketById(id: string): Promise<INetOfficeService.TicketResult>;
  getTickets(params: INetOfficeService.TicketParams): Promise<INetOfficeService.TicketResult[]>;

  getBusiness(id: string): Promise<IBusinessDTO>;

  getPendencies(ticketId: string): Promise<IPendency>;
}

export namespace INetOfficeService {
  export type Params = {};

  export type ParamsCompany = {
    id?: string;
    name?: string;
    limit?: string;
    document?: string;
    status?: 'Cliente' | 'Lead' | 'Contato';
  };

  export type ParamsProject = {
    id?: string;
    title?: string;
    doc?: string;
    companyId?: string;
  };

  export type Result = void;
  export type ResultCompany = ICompany;

  export type ProjectResult = IProject;

  export type TicketParams = IParamsTicket;

  export type TicketResult = ITicket;
}

export interface ICompany {
  id: string;
  nome: string;
  nome_fantasia: string;
  documento: string;
  endereco_principal: string;
  endereco_numero: string;
  endereco_complemento: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  latitude: string | null;
  longitude: string | null;
  telefone1: string;
  telefone2: string;
  tipo: string;
  status: string;
  email: string;
  data_cadastro: string;
  referencia: string;
  sexo: string;
  grupo: string;
  site: string;
  error?: string;
  'error-number'?: string;
}

export interface IApiProviderResponse<T> {
  statusCode: number;
  body: T;
  error: string | null;
}

export interface IRequestOptions {
  queryParams?: Record<string, unknown>;
}

export interface IProject {
  id: string;
  titulo: string;
  status: string;
  categoria: string;
  operador: string;
  aberto: string;
  cod_ref: string | null;
  data_criacao: string;
  data_termino: string;
  cliente_id: string;
  cliente_nome: string;
}

export interface IParamsTicket {
  id?: string;
  companyId?: string;
  status?: number;
  limit?: string;
  relacaoId?: string;
  protocolo?: string;
  refAbertura?: string;
  canalAbertura?: string;
  canalAberturaId?: string;
  order?: string;
}

export interface ITicket {
  id: string;
  id_cliente: string;
  cliente_nome: string;
  cliente_nome_fantasia: string;
  email: string;
  data_criacao: string;
  data_entrega: string;
  data_inicio: string;
  assunto: string;
  operador: string;
  operador_nome: string;
  descricao: string;
  nota_interna: string;
  obs: string;
  status: string;
  tipo: string;
  prioridade: string;
  hora: string;
  esforço: string;
  protocolo: string;
  workspace_projeto_equipe: string;
  operador_abertura: string;
  seguidores: string;
  categoria: string;
  categoria_assunto: string;
  arvore_categoria: string;
  template: string;
  titulo_template: string;
  previsao: string | null;
  pre_requisito: string | null;
  tags: string;
  data_update: string;
  data_desejada: string | null;
  seq_responsavel: string;
  local_cliente: string;
  data_finalizado: string;
  repete: string;
  repete_fim: string;
  repete_dia: string;
  repete_semana_dia: string;
  repete_mes_dia: string;
  repete_ano_dia: string;
  operador_fechamento: string;
  repete_matriz: string;
  repete_hora_inicio: string;
  operador_original: string;
  seq_responsavel_original: string;
  checklist_original: string;
  aprovadores_original: string;
  pai: string;
  timesheet: string;
  ref_abertura: string;
  tickets_pre_requisito: string;
  canal_abertura: string;
  canal_abertura_id: string;
  automation_inicio_programado: string | null;
  notify_data_desejada: string;
  notify_inicio: string;
  notify_fim: string;
  fluxo_id: string;
  fluxo_titulo: string;
  fluxo_progresso: string;
  fluxo_etapa: string;
  fluxo_etapa_titulo: string | null;
  progresso: string;
  progresso_minutos: string;
  progresso_per: string;
  ticket_id: string;
  interacoes: string | null;
  campos_adicionais: AdditionalFields;
  aprovacao: string[];
  conexoes_destino?: string[];
  conexoes_origem?: string[];
  conexoes_origem_negocio?: string[];
}

interface AdditionalFields {
  80?: string;
  1243?: string;
  1244?: string;
}

export interface IBusinessDTO {
  id: string;
  idcliente: string;
  fornecedor: string;
  vendedor: string;
  data_emissao: string;
  data_entrega: string;
  plano_venda: string;
  obs: string;
  desconto: string;
  ipi: string;
  valor_total: string;
  transportador: string;
  forma_pagamento: string;
  status: string;
  status_financeiro: string | null;
  cond_pagamento: string;
  data_pedido: string | null;
  data_cobranca: string;
  cfp: string | null;
  nome_cliente: string;
  nfe_status: string | null;
  operador: string;
  categoria: string | null;
  centro_custo: string | null;
  status_venda: string;
  data_venda: string;
  operador_venda: string;
  tags: string;
  etapa: string;
  etapa_posicao: string;
  etapa_id: string;
  board_id: string;
  data_desistencia: string | null;
  data_valida: string;
  motivo_desistencia: string | null;
  cliente_entrega: string;
  cliente_faturamento: string;
  cod_ref: string;
  cod_parceiro: string | null;
  termo: string | null;
  seguidores: string | null;
  score: string;
  parceiro: string;
  data_limite: string | null;
  projeto_id: string;
  vlr_frete: string;
  vlr_desconto: string;
  porcentagem_desconto: string;
  campos_adicionais_list: [];
  itens: IBusinessItemDTO[];
  conexoes: ConexoesDTO;
}

export interface ConexoesDTO {
  ref_id: string;
  tabela: string;
}

export interface IBusinessItemDTO {
  id: string;
  idpedido: string;
  quantidade: string;
  produto: string;
  valor_unit: string;
  valor_total: string;
  fornecedor: string | null;
  obs_produto: string;
  obs_producao: string;
  ipi: string | null;
  pontuacao_venda: string;
  data: string;
  tipo: string;
  app_validacao: string;
  app_data_validacao: string | null;
  app_obs: string | null;
  status: string;
  pai: string;
  validade: string | null;
  periodicidade: string;
  qtd_periodicidade: string;
  cod_ref: string;
  status_checkout: string;
  origem_faturamento: string;
  fornecedor_id: string;
  vlr_frete: string;
  vlr_desconto: string;
  vlr_custo: string;
  vlr_lucro: string;
}

export interface Pendency {
  id: string;
  file: string;
  secao: string;
  secao_id: string;
  board_step: string;
  board_position: string;
  funcionarios_id: string;
  status: string;
  json_data: string;
  ca_525: string;
  ca_526: string;
  ca_527: string;
  ca_1750: string;
}

export interface IPendency {
  data: Pendency[];
}
