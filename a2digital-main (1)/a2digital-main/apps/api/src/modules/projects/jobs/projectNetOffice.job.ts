/* eslint-disable camelcase */
import {
  BadRequestException,
  Inject,
  Injectable
} from '@nestjs/common';
import type { IApiProvider } from 'src/shared/providers/APIs/models/IApiProvider';
import type {
  ICreateProjectNetOfficeAPIDTO,
  ICreateProjectNetOfficeDTO,
  ICreateProjectNetOfficeJobDTO
} from '../dtos';

@Injectable()
export class ProjectNetOfficeJob {
  constructor(
    @Inject('IApiProvider')
    private apiProvider: IApiProvider
  ) {}

  async AddProject(params: ICreateProjectNetOfficeJobDTO): Promise<ICreateProjectNetOfficeDTO> {
    const body: ICreateProjectNetOfficeAPIDTO = {
      titulo: params.title,
      cliente_id: params.companyId,
      status: 'Workspace',
      usuario: 'dev@a2solucoesinteligentes.com.br'
    };

    const response = await this.apiProvider.post<ICreateProjectNetOfficeDTO>('/WorkspaceAdd', body);

    if (response.error) {
      throw new BadRequestException('Important information for creating the project is missing');
    }

    if (response.statusCode === 200 && typeof response.body !== 'object') {
      throw new BadRequestException('Project creation failed');
    }

    return response.body;
  }
}
