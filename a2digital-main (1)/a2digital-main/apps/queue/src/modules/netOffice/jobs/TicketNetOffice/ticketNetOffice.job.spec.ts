/* eslint-disable camelcase */
import type { Queue } from 'bullmq';
import { TaskStatuses } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { FakeCompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/fakes/FakeCompanies.repository';
import { FakeInstitutionsRepository } from 'src/modules/institutions/repositories/fakes/FakeInstitutions.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import { FakeProjectRepository } from 'src/modules/projects/repositories/fake/FakeProjectRepository';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { FakeScopeRepository } from 'src/modules/scopes/repositories/fake/FakeScopeRepository';
import { FakeTaskRepository } from 'src/modules/tasks/repositories/TasksRepository/fake/FakeTaskRepository';
import type { IBusinessDTO, ITicket } from '../../dtos';
import type { ScopeNetOfficeService, TicketNetOfficeService } from '../../services';
import { TicketNetOfficeJob } from './ticketNetOffice.job';

describe('TicketNetOfficeJob', () => {
  let job: TicketNetOfficeJob;
  let fakeCompaniesRepository: FakeCompaniesRepository;
  let fakeProjectRepository: FakeProjectRepository;
  let fakeScopeRepository: FakeScopeRepository;
  let fakeTaskRepository: FakeTaskRepository;
  let fakeInstitutionsRepository: FakeInstitutionsRepository;
  let company: Company;
  let project: Project;
  let scope: Scope;
  let mockBusinessData: IBusinessDTO;
  let mockTicketsData: ITicket[];

  const mockTicketService = {
    getTickets: jest.fn(),
    getTaskStatus: jest.fn()
  };

  const mockScopeService = {
    getBusiness: jest.fn()
  };
  const mockCreateTicketNetOfficeQueue = {
    add: jest.fn()
  };

  const mockUpdateTicketNetOfficeQueue = {
    add: jest.fn()
  };

  beforeEach(async () => {
    fakeCompaniesRepository = new FakeCompaniesRepository();
    fakeProjectRepository = new FakeProjectRepository(fakeCompaniesRepository);
    fakeInstitutionsRepository = new FakeInstitutionsRepository();
    fakeTaskRepository = new FakeTaskRepository(fakeInstitutionsRepository);
    fakeScopeRepository = new FakeScopeRepository(fakeProjectRepository, fakeTaskRepository);
    job = new TicketNetOfficeJob(
      mockScopeService as unknown as ScopeNetOfficeService,
      mockTicketService as unknown as TicketNetOfficeService,
      fakeScopeRepository,
      fakeTaskRepository,
      mockCreateTicketNetOfficeQueue as unknown as Queue,
      mockUpdateTicketNetOfficeQueue as unknown as Queue
    );

    company = await fakeCompaniesRepository.create({
      name: 'any_company_name',
      document: 'any_company_document',
      externalId: 'any_company_external_id'
    });

    project = await fakeProjectRepository.create({
      title: 'any_project_title',
      status: EProjectStatus.OPENING,
      externalId: 'any_project_external_id',
      pending: false
    });

    mockBusinessData = {
      id: '1',
      idcliente: company.externalId,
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
      nome_cliente: company.name,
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
      projeto_id: project.externalId,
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

    mockTicketsData = [
      {
        id: '2',
        id_cliente: company.externalId,
        cliente_nome: company.name,
        cliente_nome_fantasia: company.name,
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
        status: 'another_status',
        tipo: 'another_type',
        prioridade: 'another_priority',
        hora: 'another_hour',
        esforço: 'another_effort',
        protocolo: 'another_protocol',
        workspace_projeto_equipe: project.externalId,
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
        fluxo_etapa_titulo: 'another_flow_stage_title',
        progresso: 'another_progress',
        progresso_minutos: 'another_progress_minutes',
        progresso_per: 'another_progress_per',
        ticket_id: 'another_ticket_id',
        interacoes: 'another_interactions',
        campos_adicionais: {
          '80': 'another_service_uf',
          '1243': 'another_service_title',
          '1244': 'another_service_city'
        },
        aprovacao: [],
        conexoes_destino: ['1']
      },
      {
        id: '1',
        id_cliente: company.externalId,
        cliente_nome: company.name,
        cliente_nome_fantasia: company.name,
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
        status: 'any_status',
        tipo: 'any_type',
        prioridade: 'any_priority',
        hora: 'any_hour',
        esforço: 'any_effort',
        protocolo: 'any_protocol',
        workspace_projeto_equipe: project.externalId,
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
        fluxo_etapa_titulo: 'any_flow_stage_title',
        progresso: 'any_progress',
        progresso_minutos: 'any_progress_minutes',
        progresso_per: 'any_progress_per',
        ticket_id: 'any_ticket_id',
        interacoes: 'any_interactions',
        campos_adicionais: {
          '80': 'another_service_uf',
          '1243': 'another_service_title',
          '1244': 'another_service_city'
        },
        aprovacao: [],
        conexoes_origem: ['2'],
        conexoes_origem_negocio: ['1']
      }
    ];

    scope = await fakeScopeRepository.create({
      title: 'any_scope_title',
      externalId: mockBusinessData.itens[0].id,
      projectId: project.id
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('executeJob › should add ticket to create queue if not found', async () => {
    mockScopeService.getBusiness.mockResolvedValue(mockBusinessData);
    mockTicketService.getTickets
      .mockImplementationOnce(() => Promise.resolve(mockTicketsData))
      .mockImplementationOnce(() => Promise.resolve([mockTicketsData[0]]));

    await job.executeJob();

    expect(mockCreateTicketNetOfficeQueue.add).toHaveBeenCalledWith('CreateTicketNetOffice', {
      item: mockTicketsData[0],
      scopeId: scope.externalId
    });
  });

  it('executeJob › should add ticket to update queue if found and different', async () => {
    mockScopeService.getBusiness.mockResolvedValue(mockBusinessData);
    mockTicketService.getTickets
      .mockImplementationOnce(() => Promise.resolve(mockTicketsData))
      .mockImplementationOnce(() => Promise.resolve([mockTicketsData[0]]));

    const task = await fakeTaskRepository.create({
      title: 'any_task_title',
      description: 'any_task_description',
      status: TaskStatuses.OPEN,
      externalId: mockTicketsData[0].id,
      scopeId: scope.id
    });

    await job.executeJob();

    expect(mockUpdateTicketNetOfficeQueue.add).toHaveBeenCalledWith('UpdateTicketNetOffice', {
      item: mockTicketsData[0],
      task: { ...task, institution: null }
    });
  });

  it('getBusinessItems › should return business items if successful', async () => {
    const businessId = '1';
    const expectedBusinessItems = mockBusinessData.itens;

    mockScopeService.getBusiness.mockResolvedValueOnce({ itens: expectedBusinessItems });

    const result = await job.getBusinessItems(businessId);

    expect(result).toEqual(expectedBusinessItems);
  });

  it('getBusinessItems › should return null if business is not found', async () => {
    const businessId = 'nonexistent';

    mockScopeService.getBusiness.mockResolvedValueOnce(null);

    const result = await job.getBusinessItems(businessId);

    expect(result).toBeNull();
  });

  it('getTickets › should return filtered tickets if successful', async () => {
    const item = mockBusinessData.itens[1];
    const expectedFilteredTickets = [
      {
        id: '2',
        id_cliente: company.externalId,
        cliente_nome: company.name,
        cliente_nome_fantasia: company.name,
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
        status: 'another_status',
        tipo: 'another_type',
        prioridade: 'another_priority',
        hora: 'another_hour',
        esforço: 'another_effort',
        protocolo: 'another_protocol',
        workspace_projeto_equipe: project.externalId,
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
        fluxo_etapa_titulo: 'another_flow_stage_title',
        progresso: 'another_progress',
        progresso_minutos: 'another_progress_minutes',
        progresso_per: 'another_progress_per',
        ticket_id: 'another_ticket_id',
        interacoes: 'another_interactions',
        campos_adicionais: {
          '80': 'another_service_uf',
          '1243': 'another_service_title',
          '1244': 'another_service_city'
        },
        aprovacao: [],
        conexoes_destino: ['1']
      },
      {
        id: '1',
        id_cliente: company.externalId,
        cliente_nome: company.name,
        cliente_nome_fantasia: company.name,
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
        status: 'any_status',
        tipo: 'any_type',
        prioridade: 'any_priority',
        hora: 'any_hour',
        esforço: 'any_effort',
        protocolo: 'any_protocol',
        workspace_projeto_equipe: 'another_project_id',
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
        fluxo_etapa_titulo: 'any_flow_stage_title',
        progresso: 'any_progress',
        progresso_minutos: 'any_progress_minutes',
        progresso_per: 'any_progress_per',
        ticket_id: 'any_ticket_id',
        interacoes: 'any_interactions',
        campos_adicionais: {
          '80': 'another_service_uf',
          '1243': 'another_service_title',
          '1244': 'another_service_city'
        },
        aprovacao: [],
        conexoes_origem: ['2']
      }
    ];

    mockTicketService.getTickets.mockResolvedValueOnce(expectedFilteredTickets);

    const result = await job.getTickets(item, project.externalId);

    expect(result).toEqual(expect.arrayContaining([expectedFilteredTickets[0]]));
  });

  it('getTickets › should return null if no tickets found', async () => {
    const item = mockBusinessData.itens[1];
    const projectExternalId = 'nonexistent';

    mockTicketService.getTickets.mockResolvedValueOnce([]);

    const result = await job.getTickets(item, projectExternalId);

    expect(result).toBeNull();
  });
});
