import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { Scope } from 'src/modules/scopes/entities/Scope';
import { ScopeNetOfficeService } from '../../services';
import { CreateScopeNetOfficeProcessor } from './createScopeNetOffice.processor';

describe('CreateScopeNetOfficeProcessor', () => {
  let processor: CreateScopeNetOfficeProcessor;
  const mockScopeService = {
    createScope: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateScopeNetOfficeProcessor,
        {
          provide: ScopeNetOfficeService,
          useValue: mockScopeService
        }
      ]
    }).compile();

    processor = module.get<CreateScopeNetOfficeProcessor>(CreateScopeNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a scope', async () => {
    const projectId = Math.floor(Math.random() * 20);
    const mockJobData = {
      data: {
        item: {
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
        projectId: projectId
      }
    } as Job;

    const currentDate = new Date();

    const mockResult: Scope = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      title: mockJobData.data.item.produto,
      projectId: mockJobData.data.projectId,
      externalId: mockJobData.data.item.id,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    mockScopeService.createScope.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockScopeService.createScope).toHaveBeenCalledWith(mockJobData.data.item, projectId);
    expect(result).toBe(mockResult);
  });
});
