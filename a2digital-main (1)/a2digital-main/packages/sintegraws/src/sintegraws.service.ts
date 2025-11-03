import { Injectable } from '@nestjs/common';
import axios, { type AxiosInstance } from 'axios';

import type { ISintegraWSService } from './sintegraws.service.interface';

@Injectable()
export class SintegraWSService implements ISintegraWSService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({ baseURL: process.env.API_SINTEGRA_WS });
  }

  public async execute(params: ISintegraWSService.Params): Promise<ISintegraWSService.Result> {
    const searchParams = new URLSearchParams();

    searchParams.set('token', process.env.TOKEN_SINTEGRA_WS);

    if (params.ie) searchParams.set('ie', params.ie);
    if (params.uf) searchParams.set('uf', params.uf);
    if (params.cnpj) searchParams.set('cnpj', params.cnpj);

    searchParams.set('plugin', 'ST');

    try {
      const response = await this.api.get(`/execute-api.php?${searchParams.toString()}`);
      const data = response.data;

      switch (data.code) {
        case '0':
          return data;
        case '1':
          return { ...data, message: 'CNPJ não encontrado no SINTEGRA.' };
        case '2':
          throw new Error('CNPJ inválido.');
        case '3':
          throw new Error('Token inválido. Verifique sua autenticação.');
        case '4':
          throw new Error('Usuário não contratou pacote de créditos.');
        case '5':
          throw new Error('Os créditos contratados acabaram.');
        case '6':
          throw new Error('Plugin não existe. Verifique a configuração.');
        case '7':
          throw new Error('O site do SINTEGRA está com instabilidade. Tente novamente mais tarde.');
        case '8':
          throw new Error('Erro interno no SINTEGRA. Entre em contato com o suporte.');
        default:
          throw new Error('Erro desconhecido ao consultar o SINTEGRA.');
      }
    } catch (error) {
      throw new Error(`Erro ao consultar SINTEGRA: ${error.message}`);
    }
  }
}
