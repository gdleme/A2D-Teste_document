/* eslint-disable camelcase */
import { Injectable } from '@nestjs/common';
import type { Log } from 'database';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { Project } from 'src/modules/projects/entities/Project';
import type { User } from 'src/modules/users/entities/User.entity';

@Injectable()
export class ReportsAccessFormatter {
  private formatPaginationLinks(
    page: number,
    per: number,
    totalCount: number,
    q: string,
    endPont: string
  ) {
    const TOTAL_PAGES = Math.ceil(totalCount / per);
    const formatEndpoint = (page: number) => `/${endPont}?per=${per}&page=${page}&q=${q}`;

    return {
      prev: page === 1 ? null : formatEndpoint(page - 1),
      self: formatEndpoint(page),
      next: page === TOTAL_PAGES ? null : formatEndpoint(page + 1),
      first: formatEndpoint(1),
      last: formatEndpoint(TOTAL_PAGES)
    };
  }

  private formatPaginationMeta(page: number, per: number, totalCount: number) {
    const TOTAL_PAGES = Math.ceil(totalCount / per);

    return {
      current_page: page,
      next_page: page < TOTAL_PAGES ? page + 1 : null,
      prev_page: page > 1 ? page - 1 : null,
      total_pages: TOTAL_PAGES,
      total_count: totalCount
    };
  }

  public formatUserList(
    users: User[],
    totalCount: number,
    filters: { per: number; page: number; q?: string }
  ) {
    const { page = 1, per = 15, q = '' } = filters;

    const formattedMeta = this.formatPaginationMeta(page, per, totalCount);
    const formattedLinks = this.formatPaginationLinks(
      page,
      per,
      totalCount,
      q,
      'reports/access/users'
    );

    return {
      data: users.map((user) => ({
        id: user.idNav,
        name: user.name,
        email: user.email,
        role: user.role,
        company: {
          id: user.company.idNav,
          name: user.company.name
        },
        total_access: user.logs?.filter((log) => log.event === 'LOGIN')?.length ?? 0,
        total_order: user.logs?.filter((log) => log.event === 'PROJECT_VIEW')?.length ?? 0,
        created_at: user.createdAt,
        updated_at: user.updatedAt
      })),
      links: formattedLinks,
      meta: formattedMeta
    };
  }

  public formatCompanyList(
    companies: Company[],
    totalCount: number,
    filters: { per: string; page: string; q?: string }
  ) {
    const { page = '1', per = '15', q = '' } = filters;

    const formattedMeta = this.formatPaginationMeta(Number(page), Number(per), totalCount);
    const formattedLinks = this.formatPaginationLinks(
      Number(page),
      Number(per),
      totalCount,
      q,
      'reports/access/companies'
    );

    return {
      data: companies.map((company) => ({
        id: company.idNav,
        name: company.name,
        document: company.document,
        logs: company.logs.map((log) => ({
          id: log.idNav,
          project_name: log.projectName,
          event: log.event,
          created_at: log.createdAt,
          updated_at: log.updatedAt
        })),
        netoffice_integration: company.netofficeIntegration,
        total_access: company?._count?.logs,
        total_user: company?._count?.users,
        total_order: company?._count?.projects,
        created_at: company.createdAt,
        updated_at: company.updatedAt
      })),
      links: formattedLinks,
      meta: formattedMeta
    };
  }

  public formatProjectList(
    projects: Project[],
    totalCount: number,
    filters: { per: string; page: string; q?: string }
  ) {
    const { page = '1', per = '15', q = '' } = filters;

    const formattedMeta = this.formatPaginationMeta(Number(page), Number(per), totalCount);
    const formattedLinks = this.formatPaginationLinks(
      Number(page),
      Number(per),
      totalCount,
      q,
      'reports/access/projects'
    );

    return {
      data: projects.map((project) => ({
        id: project.idNav,
        title: project.title,
        pending: project.pending,
        status: project.status,
        comercial_ticket_number: project.comercialTicketNumber,
        company: {
          id: project.company.idNav,
          name: project.company.name
        },
        logs: project.logs.map((log) => ({
          id: log.idNav,
          user_name: log.userName,
          company_name: log.companyName,
          event: log.event,
          created_at: log.createdAt,
          updated_at: log.updatedAt
        })),
        total_access: project?._count?.logs,
        created_at: project.createdAt,
        updated_at: project.updatedAt
      })),
      links: formattedLinks,
      meta: formattedMeta
    };
  }

  public formatByUserLogsList(logs: Log[]) {
    return logs.map((log) => ({
      id: log.idNav,
      event: log.event,
      user_name: log.userName,
      company_name: log.companyName,
      project_name: log.projectName,
      created_at: log.createdAt,
      updated_at: log.updatedAt
    }));
  }
}
