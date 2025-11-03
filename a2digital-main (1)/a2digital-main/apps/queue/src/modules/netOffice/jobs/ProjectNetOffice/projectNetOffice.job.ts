import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import type { Job, Queue } from 'bullmq';
import { isAfter, isEqual, isValid, parseISO } from 'date-fns';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IApiProvider } from 'src/shared/providers/APIs/models/IApiProvider';
import type { IParamsProject, IProject } from '../../dtos';

@Injectable()
export class ProjectNetOfficeJob {
  private currentJob: Job | null = null;
  private readonly logger = new Logger(ProjectNetOfficeJob.name);

  constructor(
    @Inject('IApiProvider')
    private apiProvider: IApiProvider,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,

    @InjectQueue('CreateProjectNetOffice')
    private readonly createProjectNetOfficeQueue: Queue,

    @InjectQueue('UpdateProjectNetOffice')
    private readonly updateProjectNetOfficeQueue: Queue
  ) {}

  private log(message: string, data?: any) {
    this.logger.log(message);
    if (this.currentJob) {
      this.currentJob.updateProgress({ message });
      if (data) {
        this.currentJob.log(`${message}: ${JSON.stringify(data, null, 2)}`);
      } else {
        this.currentJob.log(message);
      }
    }
  }

  private error(message: string, error: any) {
    this.logger.error(message, error);
    if (this.currentJob) {
      this.currentJob.log(`❌ ERROR: ${message}`);
      if (error?.message) {
        this.currentJob.log(`Error details: ${error.message}`);
      }
    }
  }

  async getProjects(params: IParamsProject): Promise<IProject[]> {
    this.log('Iniciando busca de projetos...');
    const { id = '', companyId = '', title = '', doc = '' } = params || {};

    this.log(
      `Buscando projetos com /WorkspaceGet?id=${id}&cliente_id=${companyId}&titulo=${title}&doc=${doc}`
    );

    const response = await this.apiProvider.get<IProject[]>(
      `/WorkspaceGet?id=${id}&cliente_id=${companyId}&titulo=${title}&doc=${doc}`
    );

    this.log('Busca de projetos finalizada: ', {
      status: response?.statusCode,
      total: response?.body?.length || 0,
      error: response?.error
    });

    if (response.statusCode === 401) {
      throw new UnauthorizedException('Unauthorized access');
    }

    if (response.body?.length === 0) {
      return null;
    }
    return response.body;
  }

  public async executeJob(job: Job) {
    this.currentJob = job || null;

    const companies = await this.companiesRepository.findByNetofficeIntegration(true);

    const dateParseISO = parseISO(process.env.DATE_OF_GET_PROJECTS);
    const date = isValid(dateParseISO) ? new Date(dateParseISO) : new Date();

    try {
      for (const company of companies) {
        const projects = await this.getProjects({ companyId: company.externalId });

        if (!projects) {
          continue;
        }

        for (const item of projects) {
          const pending = Number(item.aberto) === 1;

          const projectCreatedAt = new Date(item.data_criacao);

          if (
            !!item.titulo &&
            (isAfter(projectCreatedAt, date) || isEqual(projectCreatedAt, date))
          ) {
            const existingProject = await this.projectRepository.findByExternalId(item.id);

            if (!existingProject) {
              await this.createProjectNetOfficeQueue.add('CreateProjectNetOffice', { item });
            } else if (
              existingProject.title !== item.titulo ||
              existingProject.pending !== pending ||
              existingProject.company.externalId !== item.cliente_id ||
              (!!item.cod_ref && existingProject.comercialTicketNumber !== item.cod_ref)
            ) {
              await this.updateProjectNetOfficeQueue.add('UpdateProjectNetOffice', {
                item,
                project: existingProject
              });
            }
          }
        }
      }
    } catch (e) {
      this.error('Erro ao executar o job ProjectNetOffice', e);
      console.error('Erro ao executar o job ProjectNetOffice', e);
    }
  }
}
