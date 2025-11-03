import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { ICreateProjectDTO } from 'src/modules/projects/dtos/ICreateProjectDTO';
import type { Project } from 'src/modules/projects/entities/Project';
import type { IUpdateProjectDTO } from '../../dtos/IUpdateProject.dto';
import type { IProjectRepository } from '../IProjectRepository';

export class FakeProjectRepository implements IProjectRepository {
  private projects: Project[] = [];

  constructor(private companiesRepository: ICompaniesRepository) {}

  public async create(data: ICreateProjectDTO): Promise<Project> {
    const id = Math.floor(Math.random() * 20);
    const project = {
      id: id,
      idNav: id.toString(),
      companyId: data.companyId,
      status: data.status,
      externalId: data.externalId,
      title: data.title,
      estimatedAt: data.estimatedAt,
      pending: data.pending,
      company: await this.companiesRepository.findById(data.companyId),
      comercialTicketNumber: data.comercialTicketNumber,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.projects.push(project);

    return project;
  }

  public async findById(id: number): Promise<Project | null> {
    const project = this.projects.find((item) => item.id === id);

    if (!project) {
      return null;
    }

    return project;
  }

  public async findByExternalId(externalId: string): Promise<Project> {
    const project = this.projects.find((item) => item.externalId === externalId);

    if (!project) {
      return null;
    }

    const company = await this.companiesRepository.findById(project.companyId);

    return Object.assign({ ...project }, { company: company });
  }

  public async findAll(): Promise<Project[]> {
    return this.projects;
  }

  async update(projectId: string, data: IUpdateProjectDTO): Promise<Project> {
    const findIndex = this.projects.findIndex((findProject) => findProject.idNav === projectId);

    if (findIndex < 0) return null;

    this.projects[findIndex] = Object.assign(this.projects[findIndex], data);

    return this.projects[findIndex];
  }

  public async findAllByComercialTicketNumber(comercialTicketNumber: string): Promise<Project[]> {
    throw new Error('Method not implemented.');
  }
}
