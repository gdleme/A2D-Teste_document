import type { ICreateUserProjectDTO } from 'src/modules/projects/dtos';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { IUpdateUserProjectDTO } from '../../dto/IUpdateUserProject.dto';

export interface IUserProjectsRepository {
  findByProjectId(id: number): Promise<UserProject[]>;
  create(data: ICreateUserProjectDTO[]): Promise<void>;
  findByIdNav(IdNav: string): Promise<UserProject | null>;
  findByUserId(userId: number, include?: Record<string, unknown>): Promise<UserProject[]>;
  delete(id: number): Promise<void>;
  findByProjectIdAndUserId(projectId: number, userId: number): Promise<UserProject | null>;
  deleteByProjectIdAndUserId(projectId: number, userId: number): Promise<void>;
  update(params: IUpdateUserProjectDTO): Promise<void>;
}
