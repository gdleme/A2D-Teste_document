/* eslint-disable camelcase */
import {
  BadRequestException,
  Inject,
  Injectable
} from '@nestjs/common';
import type { IApiProvider } from 'src/shared/providers/APIs/models/IApiProvider';
import type {
  ICreateTicketNetOfficeAPIDTO,
  ICreateTicketNetOfficeDTO,
  ICreateTicketNetOfficeJobDTO
} from '../dtos';

@Injectable()
export class TicketNetOfficeJob {
  constructor(
    @Inject('IApiProvider')
    private apiProvider: IApiProvider
  ) {}

  async AddTicket(params: ICreateTicketNetOfficeJobDTO): Promise<ICreateTicketNetOfficeDTO> {
    const body: ICreateTicketNetOfficeAPIDTO = {
      usuario: 'dev@a2solucoesinteligentes.com.br',
      operador: 'dev@a2solucoesinteligentes.com.br',
      assunto: params.subject,
      descricao: params.description,
      canal_abertura: 'a2digital',
      categoria: '347',
      tipo: '',
      cliente_id: params.companyId,
      template: 43,
      relacao_id: params.projectId
    };

    const response = await this.apiProvider.post<ICreateTicketNetOfficeDTO>('/AddTicket', body);

    if (response.error) {
      throw new BadRequestException(`Company with externalId = ${params.companyId} not found in NetOffice`);
    }

    if (response.statusCode === 200 && response.body.resposta.toLowerCase() !== 'sucesso') {
      throw new BadRequestException(response.body.resposta);
    }

    return response.body;
  }
}
