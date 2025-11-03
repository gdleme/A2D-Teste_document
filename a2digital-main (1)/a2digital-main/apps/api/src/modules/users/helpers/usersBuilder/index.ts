import { randomUUID } from 'crypto';
import { type Project, Roles, UserTypes } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { UserProject } from 'src/modules/projects/entities/UserProject';
import type { User } from 'src/modules/users/entities/User.entity';
import type { UserDepartment } from 'src/modules/users/entities/UserDepartment.entity';

export class UserBuilder {
  private userData: User;

  constructor(id: number) {
    const now = new Date();
    this.userData = {
      id: id,
      idNav: randomUUID(),
      name: 'John Doe',
      email: 'john@doe.com',
      type: UserTypes.CUSTOMER,
      role: Roles.COWORKER,
      companyId: 1,
      company: null,
      userDepartments: [],
      magicHash: null,
      magicExpiration: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
  }

  public setName(name: string) {
    this.userData.name = name;
    return this;
  }

  public setEmail(email: string) {
    this.userData.email = email;
    return this;
  }

  public setType(type: UserTypes) {
    this.userData.type = type;
    return this;
  }

  public setRole(role: Roles) {
    this.userData.role = role;
    return this;
  }

  public setCompanyId(companyId: number) {
    this.userData.companyId = companyId;
    return this;
  }

  public setCompany(company: Company) {
    this.userData.company = company;
    return this;
  }

  public setUserDepartments(userDepartments: UserDepartment[]) {
    this.userData.userDepartments = userDepartments;
    return this;
  }

  public setUserProjects(
    userProjects: Array<Partial<UserProject> & { project: Partial<Project> }>
  ) {
    this.userData.userProjects = userProjects;
    return this;
  }

  public setMagicHash(magicHash: string) {
    this.userData.magicHash = magicHash;
    return this;
  }

  public setMagicExpiration(magicExpiration: Date) {
    this.userData.magicExpiration = magicExpiration;
    return this;
  }

  build() {
    return this.userData;
  }
}
