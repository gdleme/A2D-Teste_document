import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { Inject, Injectable } from '@nestjs/common';
import type { Job } from 'bullmq';
import { isValid } from 'date-fns';
import type { Project } from 'src/modules/projects/entities/Project';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import { CompanyNetOfficeService } from '../CompanyService/companyNetOffice.service';
import type { IProjectNetOfficeService } from './projectNetOffice.interface';

@Injectable()
export class ProjectNetOfficeService implements IProjectNetOfficeService {
  constructor(
    @Inject('IProjectRepository')
    private projectRepository: IProjectRepository,

    @Inject(CompanyNetOfficeService)
    private companyNetOfficeService: CompanyNetOfficeService,

    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService
  ) {}

  public async createProject(params: IProjectNetOfficeService.Params, job: Job): Promise<Project> {
    const currentDate = new Date();

    job.log('[INFO] 🚀 Iniciando criação de projeto a partir do NetOffice...');
    job.log(`[INFO] 🔎 Buscando empresa pelo externalId = ${params.customer.id}...`);

    const company = await this.companyNetOfficeService.findByExternalIdOrCreateIfNotExists(
      params.customer.id.toString()
    );

    const projectData = {
      pending: true,
      title: params.name,
      companyId: company.id,
      externalId: params.id.toString(),
      status: EProjectStatus.OPENING,
      comercialTicketNumber: params.code,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    job.log(`[INFO] 🔧 Dados a serem cadastrados: ${JSON.stringify(projectData, null, 2)}`);
    const project = await this.projectRepository.create(projectData);

    job.log(
      `[SUCCESS] ✅ Projeto criado com sucesso (id = ${project.idNav}, nome = ${project.title})`
    );

    return project;
  }

  async updateProject(params: IProjectNetOfficeService.Params, job: Job): Promise<Project> {
    const data = {} as Record<string, any>;

    job.log(`[INFO] 🔍 Iniciando atualização do projeto (externalId = ${params.id})...`);

    const project = await this.projectRepository.findByExternalId(params.id.toString());

    if (!project) {
      return this.createProject(params, job);
    }

    job.log(`[INFO] ✅ Projeto encontrado (id = ${project.idNav})`);

    if (params.name !== project.title) {
      job.log(`[INFO] 📝 Atualizando título: '${project.title}' → '${params.name}'`);
      data.title = params.name;
    }

    if (params.customer.id.toString() !== project.company.externalId) {
      job.log(
        `[INFO] 🏢 Empresa diferente detectada: '${project.company.externalId}' → '${params.customer.id}'`
      );

      const company = await this.companyNetOfficeService.findByExternalIdOrCreateIfNotExists(
        params.customer.id.toString()
      );

      data.companyId = company.id;
    }

    if (params.code !== project.comercialTicketNumber) {
      job.log(
        `[INFO] 🎟️ Atualizando código comercial: '${project.comercialTicketNumber}' → '${params.code}'`
      );
      data.comercialTicketNumber = params.code;
    }

    if (Object.keys(data).length === 0) {
      job.log('[INFO] 📭 Nenhuma alteração detectada. Projeto permanece inalterado.');
      return project;
    }

    job.log(`[INFO] 🔧 Dados a serem atualizados: ${JSON.stringify(data, null, 2)}`);

    const updatedProject = await this.projectRepository.update(project.idNav, data);
    job.log(`[SUCCESS] ✅ Projeto atualizado com sucesso (id = ${updatedProject.idNav})`);

    return updatedProject;
  }

  public async findByExternalIdOrCreateIfNotExists(projectId: string): Promise<Project> {
    const project = await this.projectRepository.findByExternalId(projectId);

    if (!project) {
      const created = await this.netOfficeService.getProjectById(projectId);

      const company = await this.companyNetOfficeService.findByExternalIdOrCreateIfNotExists(
        created.cliente_id.toString()
      );

      const newProject = await this.projectRepository.create({
        pending: true,
        title: created.titulo,
        companyId: company.id,
        status: EProjectStatus.OPENING,
        externalId: created.id.toString(),
        comercialTicketNumber: created?.cod_ref || '0',
        createdAt: created?.data_criacao ? new Date(created.data_criacao) : new Date(),
        estimatedAt: created?.data_termino
          ? isValid(new Date(created.data_termino))
            ? new Date(created.data_termino)
            : undefined
          : undefined
      });

      return newProject;
    }

    return project;
  }
}
