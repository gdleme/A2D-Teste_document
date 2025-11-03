import { randomUUID } from 'node:crypto';
import type { ICreateUserProjectDTO } from 'src/modules/projects/dtos';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { IUpdateUserProjectDTO } from 'src/modules/users/dto/IUpdateUserProject.dto';
import type { IUserProjectsRepository } from '../IUserProjects.repository';

export class FakeUserProjectsRepository implements IUserProjectsRepository {
  public userProjects: UserProject[] = [];

  public async create(data: ICreateUserProjectDTO[]): Promise<void> {
    const userProject: UserProject[] = data.map((item) => ({
      id: this.userProjects.length + 1,
      idNav: randomUUID(),
      userId: item.userId,
      role: item.role,
      expiredAt: new Date(),
      projectId: item.projectId,
      canGenerateReports: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    this.userProjects = [...this.userProjects, ...userProject];
  }

  public async findByIdNav(IdNav: string): Promise<UserProject | null> {
    return this.userProjects.find((userProject) => userProject.idNav === IdNav) || null;
  }

  public async findByUserId(userId: number): Promise<UserProject[]> {
    return this.userProjects.filter((userProject) => userProject.userId === userId);
  }

  public async delete(id: number): Promise<void> {
    this.userProjects = this.userProjects.filter((userProject) => userProject.id !== id);
  }

  public async deleteByProjectIdAndUserId(_projectId: number, _userId: number): Promise<void> {
    throw new Error('Method not implemented.');
  }

  public async findByProjectIdAndUserId(
    _projectId: number,
    _userId: number
  ): Promise<UserProject | null> {
    throw new Error('Method not implemented.');
  }

  public async findByProjectId(_id: number): Promise<UserProject[]> {
    throw new Error('Method not implemented.');
  }

  public async update(_params: IUpdateUserProjectDTO): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
