import { Test, type TestingModule } from '@nestjs/testing';
import axios from 'axios';
import type { Company } from './entities/domain/company';
import type { CompanyDTO } from './entities/dto/company';
import { SerProService } from './serpro.service';

// Mock do módulo axios
jest.mock('axios');

describe('SerProService', () => {
  let sut: SerProService;
  const mockCompanyData: CompanyDTO = {
    ni: '34238864000168',
    tipoEstabelecimento: '1',
    nomeEmpresarial: 'UHIEQKX WHNHIWD NH FIXKHUUWPHMVX NH NWNXU (UHIFIX)',
    nomeFantasia: 'UHIFIX UHNH',
    situacaoCadastral: {
      codigo: '2',
      data: '2019-06-19',
      motivo: ''
    },
    naturezaJuridica: {
      codigo: '2011',
      descricao: 'Empresa Pública'
    },
    dataAbertura: '1967-06-30',
    cnaePrincipal: {
      codigo: '6204000',
      descricao: 'Consultoria em tecnologia da informação'
    },
    endereco: {
      tipoLogradouro: 'SETOR',
      logradouro: 'NH BIWMNH WIHW MXIVH',
      numero: 'Q.601',
      complemento: 'LOTE V',
      cep: '70836900',
      bairro: 'ASA NORTE',
      municipio: {
        codigo: '9701',
        descricao: 'BRASILIA'
      },
      uf: 'DF',
      pais: {
        codigo: '105',
        descricao: 'BRASIL'
      }
    },
    municipioJurisdicao: {
      codigo: '0110100',
      descricao: 'BRASÍLIA'
    },
    telefones: [
      {
        ddd: '61',
        numero: '22222222'
      },
      {
        ddd: '61',
        numero: '22222222'
      }
    ],
    socios: [],
    correioEletronico: 'EMPRESA@XXXXXX.BR',
    capitalSocial: '0',
    porte: '05',
    situacaoEspecial: '',
    dataSituacaoEspecial: ''
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [],
      providers: [SerProService]
    }).compile();

    sut = module.get<SerProService>(SerProService);
  });

  it('should be defined', () => {
    expect(sut).toBeDefined();
  });

  describe('execute', () => {
    it('should fetch company data and map it', async () => {
      jest.mock('axios', () => ({
        get: jest.fn().mockResolvedValueOnce({ data: mockCompanyData })
      }));

      (axios.get as jest.Mock).mockResolvedValueOnce({ data: mockCompanyData });

      const cnpj = '123123123123123';
      const response: Company = await sut.execute(cnpj);

      expect(response).toHaveProperty('ni');
      expect(axios.get).toHaveBeenCalled();

      jest.clearAllMocks();
    });
  });
});
