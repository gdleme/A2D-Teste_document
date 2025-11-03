import { Test, type TestingModule } from '@nestjs/testing';
import axios from 'axios';

import { SintegraWSService } from './sintegraws.service';
import type { ISintegraWSService } from './sintegraws.service.interface';

jest.mock('axios', () => {
  const mockAxios = jest.genMockFromModule<typeof axios>('axios');
  mockAxios.create = jest.fn(() => mockAxios);

  return mockAxios;
});

describe('SintegraWSService', () => {
  let service: ISintegraWSService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SintegraWSService]
    }).compile();

    service = module.get<SintegraWSService>(SintegraWSService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('execute', () => {
    it('should return data when code is "0" (OK) for CNPJ', async () => {
      const mockResponse = {
        code: '0',
        status: 'OK',
        message: 'Pesquisa realizada com sucesso.',
        nome_empresarial: 'Empresa Exemplo',
        cnpj: '12345678000195',
        inscricao_estadual: '123456789',
        tipo_inscricao: '2',
        data_situacao_cadastral: '2025-01-01',
        situacao_cnpj: 'Ativo',
        situacao_ie: 'Ativa',
        nome_fantasia: 'Exemplo Fantasia',
        data_inicio_atividade: '2000-01-01',
        regime_tributacao: 'Simples Nacional',
        informacao_ie_como_destinatario: 'Sim',
        porte_empresa: 'Médio',
        cnae_principal: { code: '1234', text: 'Comércio' },
        data_fim_atividade: '',
        uf: 'SP',
        municipio: 'São Paulo',
        logradouro: 'Rua Exemplo',
        complemento: '',
        cep: '01234567',
        numero: '1000',
        bairro: 'Centro',
        ibge: { codigo_municipio: '1234567', codigo_uf: '35' }
      };

      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = { cnpj: '12345678000195' };
      const result = await service.execute(params);

      expect(result).toEqual(mockResponse);
    });

    it('should return data when code is "0" (OK) for UF and IE parameters', async () => {
      const mockResponse = {
        code: '0',
        status: 'OK',
        message: 'Pesquisa realizada com sucesso.',
        nome_empresarial: 'Empresa Exemplo',
        cnpj: '12345678000195',
        inscricao_estadual: '123456789',
        tipo_inscricao: '2',
        data_situacao_cadastral: '2025-01-01',
        situacao_cnpj: 'Ativo',
        situacao_ie: 'Ativa',
        nome_fantasia: 'Exemplo Fantasia',
        data_inicio_atividade: '2000-01-01',
        regime_tributacao: 'Simples Nacional',
        informacao_ie_como_destinatario: 'Sim',
        porte_empresa: 'Médio',
        cnae_principal: { code: '1234', text: 'Comércio' },
        data_fim_atividade: '',
        uf: 'SP',
        municipio: 'São Paulo',
        logradouro: 'Rua Exemplo',
        complemento: '',
        cep: '01234567',
        numero: '1000',
        bairro: 'Centro',
        ibge: { codigo_municipio: '1234567', codigo_uf: '35' }
      };

      // Mock para simular a resposta da consulta com UF e IE
      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = {
        cnpj: '12345678000195',
        uf: 'SP',
        ie: '123456789'
      };
      const result = await service.execute(params);

      // Verificando se o retorno corresponde à resposta simulada
      expect(result).toEqual(mockResponse);

      expect(result.uf).toBe('SP');

      expect(result.inscricao_estadual).toBe('123456789');
    });

    it('should return a message when code is "1" (CNPJ not found)', async () => {
      const mockResponse = {
        code: '1',
        status: 'OK',
        message: 'Nenhum estabelecimento encontrado no SINTEGRA.'
      };

      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = { cnpj: '98765432000100' };
      const result = await service.execute(params);

      expect(result.message).toBe('CNPJ não encontrado no SINTEGRA.');
    });

    it('should throw an error when code is "2" (invalid CNPJ)', async () => {
      const mockResponse = { code: '2', status: 'ERROR', message: 'CNPJ inválido.' };

      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = { cnpj: '00000000000000' };

      await expect(service.execute(params)).rejects.toThrow('CNPJ inválido.');
    });

    it('should throw an error when code is "3" (invalid token)', async () => {
      const mockResponse = { code: '3', status: 'ERROR', message: 'Token inválido.' };

      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = { cnpj: '12345678000195' };

      await expect(service.execute(params)).rejects.toThrow(
        'Token inválido. Verifique sua autenticação.'
      );
    });

    it('should throw an error for unknown error codes', async () => {
      const mockResponse = { code: '999', status: 'ERROR', message: 'Erro desconhecido.' };

      (axios.get as jest.Mock).mockResolvedValue({ data: mockResponse });

      const params: ISintegraWSService.Params = { cnpj: '12345678000195' };

      await expect(service.execute(params)).rejects.toThrow(
        'Erro desconhecido ao consultar o SINTEGRA.'
      );
    });
  });
});
