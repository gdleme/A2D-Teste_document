/* eslint-disable camelcase */
import { Roles, TaskStatuses } from 'database';
import type { User } from 'src/modules/users/entities/User.entity';

import type { IFindProjectByIdResponse } from '../dtos/FindProjectById.dto';
import type { ICreateProjectDepartmentFormatterDTO } from '../dtos/ICreateProjectDepartment.dto';
import type { IListProjectResponse } from '../dtos/ListProjectFilters.dto';
import type { Project } from '../entities/Project';
import { EProjectStatus, EProjectStatusTranslate } from '../enums/ProjectStatus.enum';
import type { IProjectFormatter } from './project.interface';

export class ProjectFormatter implements IProjectFormatter {
  public static handleList(projects: IListProjectResponse[]) {
    return projects.map((project) => ({
      id: project.idNav,
      comercial_ticket: project.comercialTicketNumber,
      title: project.title,
      evolution: ProjectFormatter.formatEvolution(project),
      status: EProjectStatusTranslate[project.status],
      pending: project.pending ? 'Sim' : 'Não',
      role: project.role || Roles.ADMIN,
      task_pendency_count: project.scopes?.reduce(
        (count, scope) =>
          count +
          (scope.tasks?.reduce(
            (taskCount, task) => taskCount + (task?.taskPendencies?.length || 0),
            0
          ) || 0),
        0
      ),
      company: project?.company && {
        id: project.company.idNav,
        name: project.company.name
      },
      created_at: project.createdAt
    }));
  }

  public static formatEvolution(project: IListProjectResponse) {
    const totalTasks = project.scopes.reduce(
      (accumulator, current) => accumulator + current.tasks.length,
      0
    );

    const totalTasksCompleted = project.scopes.reduce(
      (accumulator, current) =>
        accumulator + current.tasks.filter((task) => task.status === TaskStatuses.CLOSED).length,
      0
    );

    return `${totalTasksCompleted}/${totalTasks}`;
  }

  public static formatList(
    projects: IListProjectResponse[],
    totalCount: number,
    filters: {
      per: number;
      page: number;
      search: string;
    }
  ) {
    const TOTAL_PAGES = Math.ceil(totalCount / filters.per);

    const formatEndpoint = (page: number) =>
      `/projects?per=${filters.per}&page=${page}&search=${filters.search}`;

    const formattedLinks = {
      prev: filters.page === 1 ? null : formatEndpoint(filters.page - 1),
      self: formatEndpoint(filters.page),
      next: filters.page === TOTAL_PAGES ? null : formatEndpoint(filters.page + 1),
      first: formatEndpoint(1),
      last: formatEndpoint(TOTAL_PAGES)
    };

    const formattedMeta = {
      current_page: filters.page,
      next_page: filters.page < TOTAL_PAGES ? filters.page + 1 : null,
      prev_page: filters.page > 1 ? filters.page - 1 : null,
      total_pages: TOTAL_PAGES,
      total_count: totalCount
    };

    return {
      data: ProjectFormatter.handleList(projects),
      links: formattedLinks,
      meta: formattedMeta
    };
  }

  public static handleUnique(project: IFindProjectByIdResponse): any {
    return {
      id: project.idNav,
      external_id: project.externalId,
      title: `[${project.comercialTicketNumber}] ${project.title}`,
      comercial_ticket: project.comercialTicketNumber,
      estimated_at: project.estimatedAt,
      pending: project.pending,
      status: project.status,
      created_at: project.createdAt,
      updated_at: project.updatedAt,
      company: project?.company && {
        id: project.company.idNav,
        name: project.company.name
      },
      commercials:
        project.projectCommercials?.map(({ idNav, owner, dealQuote }) => ({
          id: idNav,
          name: owner.name,
          email: owner.email,
          proposal: dealQuote.externalId,
          document_url: dealQuote.documentUrl,
          total_value: dealQuote.totalValue,
          approved_at: dealQuote.approvedAt
        })) || [],
      scopes: project.scopes.map((scope) => ({
        id: scope.idNav,
        title: scope.title,
        tasks: scope.tasks.map((task) => ({
          id: task.idNav,
          title: task.title,
          status: task.status,
          protocol: task.protocol,
          protocoled: task.protocoled,
          description: task.description,
          operational_ticket: task.operationalTicket,
          service_title: task.serviceTitle,
          service_city: task.serviceCity,
          service_uf: task.serviceUF,
          step_flow: task.stepFlow,
          task_pendencies: task.taskPendencies.map((taskPendency) => ({
            id: taskPendency.idNav,
            title: taskPendency?.title,
            status: taskPendency.status,
            protocol: taskPendency?.protocol?.code,
            documents:
              task?.taskDocuments
                ?.filter((doc) => doc.title === taskPendency.idNav)
                ?.map((doc) => ({
                  id: doc?.document?.idNav,
                  url: doc?.document?.url
                })) || [],
            created_at: taskPendency.createdAt
          }))
        }))
      }))
    };
  }

  public static handleProjectUsers(data: Project & { users: User[] }) {
    return {
      id: data.idNav,
      title: data.title,
      pending: data.pending,
      status: data.status,
      estimated_at: data.estimatedAt,
      created_at: data.createdAt,
      updated_at: data.updatedAt,
      users: data.users.map((user) => ({
        id: user.idNav,
        name: user.name,
        created_at: user.createdAt,
        updated_at: user.updatedAt
      }))
    };
  }

  public static handleProjectDepartments(projectDepartments: ICreateProjectDepartmentFormatterDTO) {
    return {
      project: {
        id: projectDepartments.project.idNav,
        title: projectDepartments.project.title,
        status: projectDepartments.project.status,
        pending: projectDepartments.project.pending,
        estimated_at: projectDepartments.project.estimatedAt,
        departments: projectDepartments.project.departments.map((department) => ({
          id: department.idNav,
          title: department.title,
          description: department.description,
          created_at: department.createdAt,
          updated_at: department.updatedAt
        })),
        created_at: projectDepartments.project.createdAt,
        updated_at: projectDepartments.project.updatedAt
      },
      failedAssociates: projectDepartments.failedAssociates
    };
  }
}
