import { randomUUID } from 'crypto';
/* eslint-disable camelcase */
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import { CompanyNetOfficeService } from '../../services/CompanyService/companyNetOffice.service';
import { UpdateCompanyNetOfficeProcessor } from './updateCompanyNetOffice.processor';

describe('UpdateCompanyNetOfficeProcessor', () => {
  let processor: UpdateCompanyNetOfficeProcessor;
  const mockCompanyService = {
    updateCompany: jest.fn(),
    updateCompaniesConnector: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateCompanyNetOfficeProcessor,
        {
          provide: CompanyNetOfficeService,
          useValue: mockCompanyService
        }
      ]
    }).compile();

    processor = module.get<UpdateCompanyNetOfficeProcessor>(UpdateCompanyNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should update a company', async () => {
    const currentDate = new Date();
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
        },
        company: {
          id: Math.floor(Math.random() * 20),
          idNav: randomUUID(),
          name: 'existing_any_name',
          document: '11.010.100/0001-01',
          externalId: '1',
          createdAt: currentDate,
          updatedAt: currentDate
        }
      }
    } as Job;

    await processor.process(mockJobData);

    expect(mockCompanyService.updateCompany).toHaveBeenCalledWith(
      mockJobData.data.item,
      mockJobData.data.company
    );
  });

  it('process › should trigger the company update queue', async () => {
    await processor.process({ data: {} } as Job);

    expect(mockCompanyService.updateCompaniesConnector).toHaveBeenCalled();
  });
});
