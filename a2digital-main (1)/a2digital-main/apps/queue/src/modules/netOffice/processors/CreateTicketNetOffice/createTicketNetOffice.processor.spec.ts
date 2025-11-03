import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { TaskStatuses } from 'database';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import type { Task } from 'src/modules/tasks/entities/Task';
import { TicketNetOfficeService } from '../../services';
import { CreateTicketNetOfficeProcessor } from './createTicketNetOffice.processor';

describe('CreateTicketNetOfficeProcessor', () => {
  let processor: CreateTicketNetOfficeProcessor;
  const mockTicketService = {
    createTask: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateTicketNetOfficeProcessor,
        {
          provide: TicketNetOfficeService,
          useValue: mockTicketService
        }
      ]
    }).compile();

    processor = module.get<CreateTicketNetOfficeProcessor>(CreateTicketNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a task', async () => {
    const scopeId = randomUUID();

    const mockJobData = {
      data: {
        item: {
          id: '1',
          id_cliente: 'any_company_id',
          cliente_nome: 'any_company_name',
          cliente_nome_fantasia: 'any_company_fantasy_name',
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
          workspace_projeto_equipe: 'any_project_id',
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
            '1243': 'any_service_title',
            '80': 'any_service_city',
            '1244': 'any_service_uf'
          },
          aprovacao: [],
          conexoes_origem: ['1']
        },
        scopeId: scopeId
      }
    } as Job;

    const mockResult: Task = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      title: mockJobData.data.item.assunto,
      description: mockJobData.data.item.descricao,
      status: TaskStatuses.OPEN,
      scopeId: Math.floor(Math.random() * 20),
      operationalTicket: mockJobData.data.item.id,
      protocol: mockJobData.data.item.protocolo,
      protocoled: new Date(mockJobData.data.item.data_criacao),
      externalId: mockJobData.data.item.id,
      parentTaskId: null,
      institutionId: null,
      assignedTo: null,
      estimatedAt: null,
      stepFlow: EProjectStatus.PROTOCOL,
      serviceTitle: mockJobData.data.item.campos_adicionais['1243'].serviceTitle,
      serviceCity: mockJobData.data.item.campos_adicionais['80'].serviceCity,
      serviceUF: mockJobData.data.item.campos_adicionais['1244'].serviceUF,
      createdAt: new Date(mockJobData.data.item.data_criacao),
      updatedAt: new Date(mockJobData.data.item.data_update)
    };

    mockTicketService.createTask.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockTicketService.createTask).toHaveBeenCalledWith(mockJobData.data.item, scopeId);
    expect(result).toBe(mockResult);
  });
});
