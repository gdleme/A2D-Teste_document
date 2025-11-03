import type { User } from '../entities/User.entity';

export function usersMappers(users: User[]) {
  return users.map((user) => ({
    id: user.idNav,
    name: user.name,
    email: user.email,
    type: user.type,
    company: user?.company
      ? {
          id: user.company.idNav,
          name: user.company.name
        }
      : null,
    projects:
      user.userProjects?.map(({ project }) => ({
        id: project.idNav,
        title: project.title
      })) || [],
    role: user.role,
    created_at: user.createdAt,
    updated_at: user.updatedAt
  }));
}
