import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import { CompanyNetOfficeService } from '../../services/CompanyService/companyNetOffice.service';
import { CreateCompanyNetOfficeProcessor } from './createCompanyNetOffice.processor';

describe('CreateCompanyNetOfficeProcessor', () => {
  let processor: CreateCompanyNetOfficeProcessor;
  const mockCompanyService = {
    createCompany: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateCompanyNetOfficeProcessor,
        {
          provide: CompanyNetOfficeService,
          useValue: mockCompanyService
        }
      ]
    }).compile();

    processor = module.get<CreateCompanyNetOfficeProcessor>(CreateCompanyNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a company', async () => {
    const mockJobData = {
      data: {
        item: {
          id: '1',
          nome: 'any_name',
          nome_fantasia: 'any_fantasy_name',
          documento: '00.000.000/0000-00',
          endereco_principal: 'any_address',
          endereco_numero: '10',
          endereco_complemento: '',
          bairro: 'any_neighborhood',
          cep: '00.000-000',
          cidade: 'any_city',
          estado: 'any_state',
          latitude: null,
          longitude: null,
          telefone1: '(00) 0000-0000',
          telefone2: '',
          tipo: 'any_type',
          status: 'any_status',
          email: 'any_email@email.com',
          data_cadastro: '2023-10-26',
          referencia: '',
          sexo: '',
          grupo: '',
          site: ''
        }
      }
    } as Job;

    const currentDate = new Date();

    const mockResult: Company = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      name: mockJobData.data.item.nome,
      document: mockJobData.data.item.documento,
      externalId: mockJobData.data.item.id,
      netofficeIntegration: false,
      createdAt: currentDate,
      updatedAt: currentDate
    };
    mockCompanyService.createCompany.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockCompanyService.createCompany).toHaveBeenCalledWith(mockJobData.data.item);
    expect(result).toBe(mockResult);
  });
});
