/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable camelcase */
import { BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { TaskStatuses } from 'database';
import type { ICreateCompanyDTO } from 'src/modules/companies/dtos';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import type { Institution } from 'src/modules/institutions/entities/Institution.entity';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import type { ICreateTaskDTO } from 'src/modules/tasks/dtos';
import type { Task } from 'src/modules/tasks/entities/Task';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import { FakeUsersRepository } from 'src/modules/users/repositories/UsersRepository/fakes/FakeUsers.repository';
import type {
  IApiProvider,
  IApiProviderResponse,
  IRequestOptions
} from 'src/shared/providers/APIs/models/IApiProvider';
import type { IBusinessDTO, ITicket } from '../../dtos';
import type { RequirementNetOfficeService } from '../RequirementService/requirementNetOffice.service';
import { TicketNetOfficeService } from './ticketNetOffice.service';

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

const mockGet = (returnValue: IApiProviderResponse<any>) => {
  (apiProviderMock.get as jest.Mock).mockResolvedValue(returnValue);
};

const requirementServiceMock = {
  getRequirements: jest.fn()
};

const companyData: ICreateCompanyDTO = {
  name: 'any_company',
  document: 'any_document',
  externalId: 'any_external_id'
};

const projectData: ICreateProjectDTO = {
  title: 'any_title',
  status: EProjectStatus.OPENING,
  pending: true,
  externalId: 'any_project_external_id'
};

const mockBusinessData: IBusinessDTO = {
  id: '1',
  idcliente: companyData.externalId,
  fornecedor: 'any_supplier',
  vendedor: 'any_seller',
  data_emissao: '2023-10-26',
  data_entrega: '2023-10-26',
  plano_venda: 'any_sales_plan',
  obs: 'any_observation',
  desconto: 'any_discount',
  ipi: 'any_ipi',
  valor_total: 'any_amount',
  transportador: 'any_transporter',
  forma_pagamento: 'any_payment_method',
  status: 'any_status',
  status_financeiro: 'any_financial_status',
  cond_pagamento: 'any_payment_condition',
  data_pedido: '2023-10-26 13:55:59',
  data_cobranca: '2023-10-26 13:55:59',
  cfp: 'any_cfp',
  nome_cliente: companyData.name,
  nfe_status: 'any_nfe_status',
  operador: 'any_email@email.com',
  categoria: 'any_category',
  centro_custo: 'any_cost_center',
  status_venda: 'any_sale_status',
  data_venda: '2023-10-26 13:55:59',
  operador_venda: 'any_email@email.com',
  tags: 'any_tag',
  etapa: 'any_stage',
  etapa_posicao: 'any_step_position',
  etapa_id: 'any_stage_id',
  board_id: 'any_board_id',
  data_desistencia: null,
  data_valida: '2023-10-26 13:55:59',
  motivo_desistencia: null,
  cliente_entrega: 'any_customer_delivery',
  cliente_faturamento: 'any_billing_customer',
  cod_ref: 'any_cod_ref',
  cod_parceiro: 'any_cod_partner',
  termo: 'any_term',
  seguidores: 'any_followers',
  score: 'any_score',
  parceiro: 'any_partner',
  data_limite: null,
  projeto_id: projectData.externalId,
  vlr_frete: 'any_shipping_value',
  vlr_desconto: 'any_discount_value',
  porcentagem_desconto: 'any_discount_percentage',
  campos_adicionais_list: [],
  itens: [
    {
      id: 'any_item_id',
      idpedido: 'any_order_id',
      quantidade: 'any_amount',
      produto: 'any_product',
      valor_unit: 'any_unitary_value',
      valor_total: 'any_total_value',
      fornecedor: 'any_supplier',
      obs_produto: 'any_obs_product',
      obs_producao: 'any_obs_production',
      ipi: 'any_ipi',
      pontuacao_venda: 'any_sales_score',
      data: '2023-10-26 13:55:59',
      tipo: 'any_type',
      app_validacao: 'any_app_validation',
      app_data_validacao: '2023-10-26',
      app_obs: 'any_app_observation',
      status: 'nay_status',
      pai: '0',
      validade: 'any_validity',
      periodicidade: 'any_frequency',
      qtd_periodicidade: 'any_quantity_periodicity',
      cod_ref: 'any_cod_ref',
      status_checkout: 'any_checkout_status',
      origem_faturamento: 'any_billing_origin',
      fornecedor_id: 'any_supplier_id',
      vlr_frete: 'any_shipping_value',
      vlr_desconto: 'any_discount_value',
      vlr_custo: 'any_cost_value',
      vlr_lucro: 'any_profit_value'
    },
    {
      id: 'another_item_id',
      idpedido: 'another_order_id',
      quantidade: 'another_amount',
      produto: 'another_product',
      valor_unit: 'another_unitary_value',
      valor_total: 'another_total_value',
      fornecedor: 'another_supplier',
      obs_produto: 'another_obs_product',
      obs_producao: 'another_obs_production',
      ipi: 'another_ipi',
      pontuacao_venda: 'another_sales_score',
      data: '2023-10-26 13:55:59',
      tipo: 'another_type',
      app_validacao: 'another_app_validation',
      app_data_validacao: '2023-10-26',
      app_obs: 'another_app_observation',
      status: 'nay_status',
      pai: 'any_item_id',
      validade: 'another_validity',
      periodicidade: 'another_frequency',
      qtd_periodicidade: 'another_quantity_periodicity',
      cod_ref: 'another_cod_ref',
      status_checkout: 'another_checkout_status',
      origem_faturamento: 'another_billing_origin',
      fornecedor_id: 'another_supplier_id',
      vlr_frete: 'another_shipping_value',
      vlr_desconto: 'another_discount_value',
      vlr_custo: 'another_cost_value',
      vlr_lucro: 'another_profit_value'
    }
  ],
  conexoes: {
    ref_id: 'any_ref_id',
    tabela: 'any_table'
  }
};

const mockTicketsData: ITicket[] = [
  {
    id: '2',
    id_cliente: companyData.externalId,
    cliente_nome: companyData.name,
    cliente_nome_fantasia: companyData.name,
    email: 'another_email@example.com',
    data_criacao: '2023-10-26 13:00:08',
    data_entrega: '2023-10-26 13:00:08',
    data_inicio: '2023-10-26 13:00:08',
    assunto: 'another_subject',
    operador: 'another_operator',
    operador_nome: 'another_name_operator',
    descricao: 'another_description',
    nota_interna: 'another_internal_note',
    obs: 'another_observation',
    status: 'Aberto',
    tipo: 'another_type',
    prioridade: 'another_priority',
    hora: 'another_hour',
    esforço: 'another_effort',
    protocolo: 'another_protocol',
    workspace_projeto_equipe: projectData.externalId,
    operador_abertura: 'another_opening_operator',
    seguidores: 'another_followers',
    categoria: 'another_category',
    categoria_assunto: 'another_subject_category',
    arvore_categoria: 'another_category_tree',
    template: 'another_template',
    titulo_template: 'another_template_title',
    previsao: 'another_forecast',
    pre_requisito: 'another_prerequisite',
    tags: 'another_tag',
    data_update: '2023-10-26 13:00:08',
    data_desejada: '2023-10-30 13:00:08',
    seq_responsavel: 'another_responsible_seq',
    local_cliente: 'another_client_location',
    data_finalizado: '2023-10-27 13:00:08',
    repete: 'another_repeat',
    repete_fim: '0000-00-00 00:00:00',
    repete_dia: 'another_repeat_day',
    repete_semana_dia: 'another_repeat_week_day',
    repete_mes_dia: 'another_repeat_month_day',
    repete_ano_dia: 'another_year_day',
    operador_fechamento: 'another_closing_operator',
    repete_matriz: 'another_repeat_matrix',
    repete_hora_inicio: 'another_time_start',
    operador_original: 'another_email@example.com',
    seq_responsavel_original: 'another_original_responsible_sequence',
    checklist_original: 'another_original_checklist',
    aprovadores_original: 'another_original_approvers',
    pai: 'another_father',
    timesheet: 'another_timesheet',
    ref_abertura: 'another_ref_opening',
    tickets_pre_requisito: 'another_prerequisite_tickets',
    canal_abertura: 'another_opening_channel',
    canal_abertura_id: mockBusinessData.itens[1].id,
    automation_inicio_programado: 'another_automation_start_programmed',
    notify_data_desejada: 'another_notify_desired_date',
    notify_inicio: 'another_notify_home',
    notify_fim: 'another_end',
    fluxo_id: 'another_flow_id',
    fluxo_titulo: 'another_flow_title',
    fluxo_progresso: 'another_flow_progress',
    fluxo_etapa: 'another_flow_stage',
    fluxo_etapa_titulo: 'Time',
    progresso: '0',
    progresso_minutos: 'another_progress_minutes',
    progresso_per: 'another_progress_per',
    ticket_id: 'another_ticket_id',
    interacoes: 'another_interactions',
    campos_adicionais: {
      '80': 'another_state',
      '1243': 'another_service',
      '1244': 'another_city'
    },
    aprovacao: [],
    conexoes_destino: ['1']
  },
  {
    id: '1',
    id_cliente: companyData.externalId,
    cliente_nome: companyData.name,
    cliente_nome_fantasia: companyData.name,
    email: 'any_email@example.com',
    data_criacao: '2023-10-26 13:00:08',
    data_entrega: '2023-10-26 13:00:08',
    data_inicio: '2023-10-26 13:00:08',
    assunto: 'any_subject',
    operador: 'any_operator',
    operador_nome: 'any_name_operator',
    descricao: 'any_description',
    nota_interna: 'any_internal_note',
    obs: 'any_observation',
    status: 'Aberto',
    tipo: 'any_type',
    prioridade: 'any_priority',
    hora: 'any_hour',
    esforço: 'any_effort',
    protocolo: 'any_protocol',
    workspace_projeto_equipe: projectData.externalId,
    operador_abertura: 'any_opening_operator',
    seguidores: 'any_followers',
    categoria: 'any_category',
    categoria_assunto: 'any_subject_category',
    arvore_categoria: 'any_category_tree',
    template: 'any_template',
    titulo_template: 'any_template_title',
    previsao: 'any_forecast',
    pre_requisito: 'any_prerequisite',
    tags: 'any_tag',
    data_update: '2023-10-26 13:00:08',
    data_desejada: '2023-10-30 13:00:08',
    seq_responsavel: 'any_responsible_seq',
    local_cliente: 'any_client_location',
    data_finalizado: '2023-10-27 13:00:08',
    repete: 'any_repeat',
    repete_fim: '0000-00-00 00:00:00',
    repete_dia: 'any_repeat_day',
    repete_semana_dia: 'any_repeat_week_day',
    repete_mes_dia: 'any_repeat_month_day',
    repete_ano_dia: 'any_year_day',
    operador_fechamento: 'any_closing_operator',
    repete_matriz: 'any_repeat_matrix',
    repete_hora_inicio: 'any_time_start',
    operador_original: 'any_email@example.com',
    seq_responsavel_original: 'any_original_responsible_sequence',
    checklist_original: 'any_original_checklist',
    aprovadores_original: 'any_original_approvers',
    pai: 'any_father',
    timesheet: 'any_timesheet',
    ref_abertura: 'any_ref_opening',
    tickets_pre_requisito: 'any_prerequisite_tickets',
    canal_abertura: 'any_opening_channel',
    canal_abertura_id: 'any_item_id',
    automation_inicio_programado: 'any_automation_start_programmed',
    notify_data_desejada: 'any_notify_desired_date',
    notify_inicio: 'any_notify_home',
    notify_fim: 'any_end',
    fluxo_id: 'any_flow_id',
    fluxo_titulo: 'any_flow_title',
    fluxo_progresso: 'any_flow_progress',
    fluxo_etapa: 'any_flow_stage',
    fluxo_etapa_titulo: 'Processo',
    progresso: '10',
    progresso_minutos: 'any_progress_minutes',
    progresso_per: 'any_progress_per',
    ticket_id: 'any_ticket_id',
    interacoes: 'any_interactions',
    campos_adicionais: {
      '80': 'another_state',
      '1243': 'another_service',
      '1244': 'another_city'
    },
    aprovacao: [],
    conexoes_origem: ['2'],
    conexoes_origem_negocio: ['1']
  }
];

const scopeData = mockBusinessData.itens[0];

const specificTicket = mockTicketsData[0];

const mockSuccessResponse = {
  statusCode: 200,
  body: mockBusinessData,
  error: null
};

const mockTicketsSuccessResponse = {
  statusCode: 200,
  body: mockTicketsData,
  error: null
};

const mockSpecificTicketSuccessResponse = {
  statusCode: 200,
  body: [specificTicket],
  error: null
};

describe('TicketNetOfficeService', () => {
  let fakeProjectsRepository: FakeProjectRepository;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeScopesRepository: FakeScopeRepository;
  let fakeTasksRepository: FakeTaskRepository;
  let fakeInstitutionsRepository: FakeInstitutionsRepository;
  let fakeUsersRepository: FakeUsersRepository;
  let iApiProvider: IApiProvider;
  let clientMock: ClientProxy;

  let ticketNetOfficeService: TicketNetOfficeService;

  let company: Company;
  let project: Project;
  let scope: Scope;
  let institution: Institution;

  beforeEach(async () => {
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeProjectsRepository = new FakeProjectRepository(fakeCompaniesRepository);
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    fakeTasksRepository = new FakeTaskRepository(fakeInstitutionsRepository);
    fakeScopesRepository = new FakeScopeRepository(fakeProjectsRepository, fakeTasksRepository);
    fakeUsersRepository = new FakeUsersRepository();
    iApiProvider = apiProviderMock;
    clientMock = {
      emit: jest.fn()
    } as unknown as ClientProxy;

    ticketNetOfficeService = new TicketNetOfficeService(
      iApiProvider,
      fakeTasksRepository,
      fakeScopesRepository,
      fakeProjectsRepository,
      fakeInstitutionsRepository,
      clientMock,
      requirementServiceMock as unknown as RequirementNetOfficeService,
      fakeUsersRepository
    );

    company = await fakeCompaniesRepository.create(companyData);
    project = await fakeProjectsRepository.create({ ...projectData, companyId: company.id });
    scope = await fakeScopesRepository.create({
      title: scopeData.produto,
      externalId: scopeData.id,
      projectId: project.id
    });
    institution = await fakeInstitutionsRepository.create({ title: specificTicket.fluxo_titulo });

    requirementServiceMock.getRequirements.mockResolvedValue({ data: [] });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getTickets', () => {
    it('should fetch tickets successfully', async () => {
      mockGet(mockSpecificTicketSuccessResponse);

      const result = await ticketNetOfficeService.getTickets({ id: specificTicket.id });

      expect(result).toEqual(mockSpecificTicketSuccessResponse.body);
    });

    it('should throw UnauthorizedException when API returns 401', async () => {
      const mockResponse = {
        statusCode: 401,
        body: {},
        error: null
      };

      mockGet(mockResponse);

      expect.assertions(2);

      try {
        await ticketNetOfficeService.getTickets({ id: 'non-existing-id' });
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        expect(error).toHaveProperty('message', 'Unauthorized access');
      }
    });

    it('should throw BadRequestException when API returns 400', async () => {
      const mockResponse = {
        statusCode: 400,
        body: {},
        error: null
      };

      mockGet(mockResponse);

      expect.assertions(2);

      try {
        await ticketNetOfficeService.getTickets({ id: 'non-existing-id' });
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Bad Request');
      }
    });

    it('Should return null if no ticket is found', async () => {
      const mockResponse = {
        statusCode: 200,
        body: null,
        error: null
      };

      mockGet(mockResponse);

      const response = await ticketNetOfficeService.getTickets({ id: 'non-existing-id' });

      expect(response).toBe(null);
    });
  });

  describe('createTask', () => {
    it('should create a task successfully', async () => {
      const task = await ticketNetOfficeService.createTask(specificTicket, scope.externalId);

      expect(task).toBeDefined();
      expect(task).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          externalId: specificTicket.id,
          status: TaskStatuses.OPEN,
          scopeId: scope.id,
          operationalTicket: specificTicket.id,
          institutionId: institution.id,
          protocol: specificTicket.protocolo,
          protocoled: new Date(specificTicket.data_criacao),
          serviceTitle: specificTicket.campos_adicionais['1243'],
          serviceCity: specificTicket.campos_adicionais['80'],
          serviceUF: specificTicket.campos_adicionais['1244'],
          stepFlow: EProjectStatus.OPENING,
          createdAt: new Date(specificTicket.data_criacao),
          updatedAt: new Date(specificTicket.data_update)
        })
      );
    });

    it('should create a first task successfully and update status of project', async () => {
      const existingProject = await fakeProjectsRepository.create({
        title: 'any_existing_project_title',
        externalId: 'any_existing_project_external_id',
        pending: false,
        status: EProjectStatus.OPENING
      });

      const existingScope = await fakeScopesRepository.create({
        title: 'any_existing_scope_title',
        externalId: 'any_existing_scope_external_id',
        projectId: existingProject.id
      });

      const task = await ticketNetOfficeService.createTask(
        { ...specificTicket, fluxo_etapa_titulo: 'Concluido' },
        existingScope.externalId
      );
      const updatedProject = await fakeProjectsRepository.findById(existingProject.id);

      expect(task).toBeDefined();
      expect(task).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          externalId: specificTicket.id,
          status: TaskStatuses.OPEN,
          scopeId: existingScope.id,
          operationalTicket: specificTicket.id,
          protocol: specificTicket.protocolo,
          protocoled: new Date(specificTicket.data_criacao),
          createdAt: new Date(specificTicket.data_criacao),
          updatedAt: new Date(specificTicket.data_update)
        })
      );
      expect(updatedProject.status).toBe(EProjectStatus.CONCLUSION);
    });

    it('should create a new task successfully and update status of project', async () => {
      const existingProject = await fakeProjectsRepository.create({
        title: 'any_existing_project_title',
        externalId: 'any_existing_project_external_id',
        pending: false,
        status: EProjectStatus.CONCLUSION
      });

      const existingScope = await fakeScopesRepository.create({
        title: 'any_existing_scope_title',
        externalId: 'any_existing_scope_external_id',
        projectId: existingProject.id
      });

      await fakeTasksRepository.create({
        title: 'any_existing_task_title',
        description: 'any_existing_task_description',
        externalId: 'any_existing_task_external_id',
        scopeId: existingScope.id,
        status: TaskStatuses.CLOSED,
        stepFlow: EProjectStatus.CONCLUSION
      });

      const task = await ticketNetOfficeService.createTask(
        specificTicket,
        existingScope.externalId
      );
      const updatedProject = await fakeProjectsRepository.findById(existingProject.id);

      expect(task).toBeDefined();
      expect(task).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          externalId: specificTicket.id,
          status: TaskStatuses.OPEN,
          scopeId: existingScope.id,
          operationalTicket: specificTicket.id,
          institutionId: institution.id,
          protocol: specificTicket.protocolo,
          protocoled: new Date(specificTicket.data_criacao),
          createdAt: new Date(specificTicket.data_criacao),
          updatedAt: new Date(specificTicket.data_update)
        })
      );
      expect(updatedProject.status).toBe(EProjectStatus.OPENING);
    });

    it('should create a new task successfully and not update status of project', async () => {
      const existingProject = await fakeProjectsRepository.create({
        title: 'any_existing_project_title',
        externalId: 'any_existing_project_external_id',
        pending: false,
        status: EProjectStatus.PROTOCOL
      });

      const existingScope = await fakeScopesRepository.create({
        title: 'any_existing_scope_title',
        externalId: 'any_existing_scope_external_id',
        projectId: existingProject.id
      });

      await fakeTasksRepository.create({
        title: 'any_existing_task_title',
        description: 'any_existing_task_description',
        externalId: 'any_existing_task_external_id',
        scopeId: existingScope.id,
        status: TaskStatuses.IN_PROGRESS,
        stepFlow: EProjectStatus.PROTOCOL
      });

      const task = await ticketNetOfficeService.createTask(
        { ...specificTicket, fluxo_etapa_titulo: 'Concluído' },
        existingScope.externalId
      );
      const updatedProject = await fakeProjectsRepository.findById(existingProject.id);

      expect(task).toBeDefined();
      expect(task).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          externalId: specificTicket.id,
          status: TaskStatuses.OPEN,
          scopeId: existingScope.id,
          operationalTicket: specificTicket.id,
          protocol: specificTicket.protocolo,
          protocoled: new Date(specificTicket.data_criacao),
          createdAt: new Date(specificTicket.data_criacao),
          updatedAt: new Date(specificTicket.data_update)
        })
      );
      expect(updatedProject.status).toBe(EProjectStatus.PROTOCOL);
    });

    it('should not create a task if scope does not exist', async () => {
      expect.assertions(2);

      try {
        await ticketNetOfficeService.createTask(specificTicket, 'non_existing_scope_id');
      } catch (error) {
        expect(error).toBeInstanceOf(NotFoundException);
        expect(error).toHaveProperty(
          'message',
          'Scope with externalId = non_existing_scope_id not found'
        );
      }
    });
  });

  describe('updateTask', () => {
    let existingTask: Task;

    beforeEach(async () => {
      const existingTaskData: ICreateTaskDTO = {
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.CONCLUSION,
        serviceTitle: 'existing_task_service_title',
        serviceCity: 'existing_task_service_city',
        serviceUF: 'existing_task_service_uf'
      };

      await fakeTasksRepository.create(existingTaskData);
      existingTask = await fakeTasksRepository.findByExternalId(existingTaskData.externalId);
    });

    it('should update a task successfully', async () => {
      const updatedScope = await ticketNetOfficeService.updateTask(existingTask, specificTicket);

      expect(updatedScope).toBeDefined();
      expect(updatedScope).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          status: TaskStatuses.OPEN,
          stepFlow: EProjectStatus.OPENING,
          serviceTitle: specificTicket.campos_adicionais['1243'],
          serviceCity: specificTicket.campos_adicionais['80'],
          serviceUF: specificTicket.campos_adicionais['1244']
        })
      );
    });

    it('should update a task and status of project successfully', async () => {
      const updatedScope = await ticketNetOfficeService.updateTask(existingTask, {
        ...specificTicket,
        fluxo_etapa_titulo: 'Protocolo'
      });

      const updatedProject = await fakeProjectsRepository.findById(project.id);

      expect(updatedScope).toBeDefined();
      expect(updatedScope).toStrictEqual(
        expect.objectContaining({
          title: specificTicket.assunto,
          description: specificTicket.descricao,
          status: TaskStatuses.OPEN,
          stepFlow: EProjectStatus.PROTOCOL
        })
      );
      expect(updatedProject.status).toBe(EProjectStatus.PROTOCOL);
    });
  });

  describe('ticketsConnector', () => {
    beforeEach(() => {
      const mockDifferentResponses: Array<IApiProviderResponse<IBusinessDTO | ITicket[]>> = [
        mockTicketsSuccessResponse,
        mockSuccessResponse,
        mockSpecificTicketSuccessResponse
      ];

      let responseIndex = 0;

      const mockGetDifferentResponses = async <T>(
        resource: string,
        _options?: IRequestOptions
      ): Promise<IApiProviderResponse<T>> => {
        if (responseIndex < mockDifferentResponses.length) {
          const response = mockDifferentResponses[responseIndex] as IApiProviderResponse<T>;
          responseIndex++;
          return response;
        }

        throw new Error(`No more mock responses for ${resource}`);
      };

      apiProviderMock.get = mockGetDifferentResponses;
    });

    it('should create new tasks when they do not exist', async () => {
      const result = await ticketNetOfficeService.ticketsConnector();

      expect(result).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            title: specificTicket.assunto,
            description: specificTicket.descricao,
            externalId: specificTicket.id,
            status: TaskStatuses.OPEN,
            scopeId: scope.id,
            operationalTicket: specificTicket.id,
            institutionId: institution.id,
            protocol: specificTicket.protocolo,
            protocoled: new Date(specificTicket.data_criacao),
            stepFlow: EProjectStatus.OPENING,
            serviceTitle: specificTicket.campos_adicionais['1243'],
            serviceCity: specificTicket.campos_adicionais['80'],
            serviceUF: specificTicket.campos_adicionais['1244'],
            createdAt: new Date(specificTicket.data_criacao),
            updatedAt: new Date(specificTicket.data_update)
          })
        ])
      );
    });

    it('should update existing tasks when data differs', async () => {
      const existingTaskData: ICreateTaskDTO = {
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.ELABORATION
      };

      await fakeTasksRepository.create(existingTaskData);

      const result = await ticketNetOfficeService.ticketsConnector();

      expect(result).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            title: specificTicket.assunto,
            description: specificTicket.descricao,
            status: TaskStatuses.OPEN,
            stepFlow: EProjectStatus.OPENING
          })
        ])
      );
    });
  });

  describe('searchProjectStatus', () => {
    it('should fetch project status with successfully', async () => {
      const result = await Promise.all([
        ticketNetOfficeService.searchProjectStatus(specificTicket.fluxo_etapa_titulo),
        ticketNetOfficeService.searchProjectStatus('Planejamento inicial e responsável'),
        ticketNetOfficeService.searchProjectStatus('Processo'),
        ticketNetOfficeService.searchProjectStatus('Concluído'),
        ticketNetOfficeService.searchProjectStatus('Cancelado'),
        ticketNetOfficeService.searchProjectStatus('Suspenso'),
        ticketNetOfficeService.searchProjectStatus('Junta Comercial')
      ]);

      expect(result).toStrictEqual(
        expect.arrayContaining([
          EProjectStatus.OPENING,
          EProjectStatus.OPENING,
          EProjectStatus.ELABORATION,
          EProjectStatus.CONCLUSION,
          EProjectStatus.CONCLUSION,
          EProjectStatus.SUSPENDED,
          EProjectStatus.PROTOCOL
        ])
      );
    });
  });

  describe('updatedProjectStatus', () => {
    beforeEach(async () => {
      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.CONCLUSION
      });
    });

    it('should update the project status for elaboration', async () => {
      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.ELABORATION
      });

      await ticketNetOfficeService.updatedProjectStatus(scope.id);

      const updatedProject = await fakeProjectsRepository.findById(project.id);

      expect(updatedProject.status).toBe(EProjectStatus.ELABORATION);
    });

    it('should update the project status for suspended', async () => {
      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.SUSPENDED
      });

      await ticketNetOfficeService.updatedProjectStatus(scope.id);

      const updatedProject = await fakeProjectsRepository.findById(project.id);

      expect(updatedProject.status).toBe(EProjectStatus.SUSPENDED);
    });

    it('should update the project status for opening', async () => {
      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.OPENING
      });

      await ticketNetOfficeService.updatedProjectStatus(scope.id);

      const updatedProject = await fakeProjectsRepository.findById(project.id);

      expect(updatedProject.status).toBe(EProjectStatus.OPENING);
    });

    it('should update the project status for protocol', async () => {
      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.OPEN,
        scopeId: scope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.PROTOCOL
      });

      await ticketNetOfficeService.updatedProjectStatus(scope.id);

      const updatedProject = await fakeProjectsRepository.findById(project.id);

      expect(updatedProject.status).toBe(EProjectStatus.PROTOCOL);
    });

    it('should update the project status for conclusion', async () => {
      const existingProject = await fakeProjectsRepository.create({
        title: 'existing_project_title',
        externalId: 'existing_project_external_id',
        status: EProjectStatus.OPENING,
        pending: false,
        companyId: company.id
      });
      const existingScope = await fakeScopesRepository.create({
        title: 'existing_scope_title',
        externalId: 'existing_scope_external_id',
        projectId: existingProject.id
      });

      await fakeTasksRepository.create({
        title: 'existing_task',
        description: 'existing_description',
        status: TaskStatuses.CLOSED,
        scopeId: existingScope.id,
        externalId: specificTicket.id,
        stepFlow: EProjectStatus.CONCLUSION
      });

      await ticketNetOfficeService.updatedProjectStatus(existingScope.id);

      const updatedProject = await fakeProjectsRepository.findById(existingProject.id);

      expect(updatedProject.status).not.toBe(EProjectStatus.OPENING);
      expect(updatedProject.status).toBe(EProjectStatus.CONCLUSION);
    });
  });
});
