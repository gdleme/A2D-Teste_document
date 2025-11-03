import type { ICreateProjectDTO } from '../dtos/ICreateProjectDTO';
import type { IUpdateProjectDTO } from '../dtos/IUpdateProject.dto';
import type { Project } from '../entities/Project';

export interface IProjectRepository {
  create(data: ICreateProjectDTO): Promise<Project>;
  findById(id: number): Promise<Project | null>;
  findByExternalId(externalId: string): Promise<Project | null>;
  findAll(): Promise<Project[]>;
  update(projectId: string, data: IUpdateProjectDTO): Promise<Project>;
  findAllByComercialTicketNumber(comercialTicketNumber: string): Promise<Project[]>;
}
