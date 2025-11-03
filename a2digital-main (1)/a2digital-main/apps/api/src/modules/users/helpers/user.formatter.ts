import { Roles } from 'database';
import type { IShowUserDTO } from '../dto/IShowUser.dto';
import type { User } from '../entities/User.entity';

export class UserFormatter {
  handle(user: User & { hasProjects?: boolean; hasGovernances?: boolean }): IShowUserDTO {
    const hasProjects =
      user.role === Roles.VISITOR || user.role === Roles.OWNER ? user.hasProjects : undefined;
    const hasGovernances =
      user.role === Roles.VISITOR || user.role === Roles.OWNER ? user.hasGovernances : undefined;

    return {
      id: user.idNav,
      name: user.name,
      email: user.email,
      type: user.type,
      role: user.role,
      company: user?.company
        ? {
            id: user.company.idNav,
            name: user.company.name,
            document: user.company.document,
            externalId: user.company.externalId
          }
        : undefined,
      projects: user.userProjects?.map(({ project, role }) => ({
        id: project.idNav,
        title: project.title,
        role: role
      })),
      count: user?._count,
      hasProjects: hasProjects,
      hasGovernances: hasGovernances,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}
