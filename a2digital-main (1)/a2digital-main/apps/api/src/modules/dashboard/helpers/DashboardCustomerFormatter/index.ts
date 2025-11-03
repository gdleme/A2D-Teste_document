import { TaskStatuses } from 'database';
import type { ListGovernanceResponse } from 'src/modules/corporate/governance/dtos/ListFilters.dto';
import { GovernanceFormatter } from 'src/modules/corporate/governance/helpers/formatters/governance.formatter';
import type {
  DashboardCustomerDTO,
  DashboardCustomerTaskDTO
} from 'src/modules/dashboard/dtos/DashboardCustomer.dto';
import type { IListProjectResponse } from 'src/modules/projects/dtos/ListProjectFilters.dto';
import { EProjectStatus } from 'src/modules/projects/enums/ProjectStatus.enum';
import { ProjectFormatter } from 'src/modules/projects/helpers/project.formatter';
import type { UserRequestDTO } from '../../../../shared/dtos/userRequest.dto';
import type { ListHistoryLicense } from '../../../corporate/governance/dtos/ListHistoryLicense.dto';

export class DashboardCustomerFormatter {
  public static handle(data: DashboardCustomerDTO) {
    return {
      company: {
        id: data.company.idNav,
        name: data.company.name,
        external_id: data.company.externalId
      },
      projects: this.formatListProjects(data.projects),
      governances: this.formatGovernances(data.governances),
      licenses: this.formatLicenses(data.licenses),
      tasks: this.formatTaskList(data.tasks),
      graphic: this.formatGraphic(data.tasks),
      project_statuses: this.formatEProjectStatuses(data.projects)
    };
  }

  private static formatGraphic(tasks: DashboardCustomerTaskDTO[]) {
    const countByCityAndUF = new Map<string, number>();

    for (const { serviceCity, serviceUF } of tasks) {
      if (serviceCity && serviceUF) {
        const key = `${serviceCity} - ${serviceUF}`;

        countByCityAndUF.set(key, (countByCityAndUF.get(key) || 0) + 1);
      }
    }

    const graphic = Array.from(countByCityAndUF.entries())
      .map(([key, value]) => {
        const [city, uf] = key.split(' - ');

        return { service_city: city, service_uf: uf, count: value };
      })
      .sort((a, b) => b.count - a.count);

    return graphic;
  }

  private static formatListProjects(projects: IListProjectResponse[]) {
    return ProjectFormatter.handleList(projects);
  }

  private static formatGovernances(governances: ListGovernanceResponse[]) {
    return GovernanceFormatter.handleList(governances, { type: 'CUSTOMER' } as UserRequestDTO);
  }

  private static formatTaskList(tasks: DashboardCustomerTaskDTO[]) {
    const openTasks = tasks.filter((task) => task.status === TaskStatuses.OPEN).length;
    const inProgressTasks = tasks.filter((task) => task.status === TaskStatuses.IN_PROGRESS).length;
    const closedTasks = tasks.filter((task) => task.status === TaskStatuses.CLOSED).length;

    return {
      open_tasks: openTasks,
      in_progress_tasks: inProgressTasks,
      closed_tasks: closedTasks
    };
  }

  private static formatInstitution(tasks: DashboardCustomerTaskDTO[]) {
    const institutionOccurrences: {
      id: string;
      title: string;
      count: number;
    }[] = [];
    const tasksFiltered = tasks.filter((task) => task.institution);

    for (const {
      institution: { idNav, title }
    } of tasksFiltered) {
      const findInstitutionIndex = institutionOccurrences.findIndex(
        (institution) => institution.id === idNav
      );

      if (findInstitutionIndex < 0) {
        institutionOccurrences.push({
          id: idNav,
          title,
          count: 1
        });
      } else {
        const findInstitution = institutionOccurrences[findInstitutionIndex];

        institutionOccurrences[findInstitutionIndex] = {
          ...findInstitution,
          count: findInstitution.count + 1
        };
      }
    }

    return institutionOccurrences;
  }

  private static formatEProjectStatuses(projects: IListProjectResponse[]) {
    let openProjects = 0;
    let inProgressProjects = 0;
    let closedProjects = 0;
    let canceledProjects = 0;
    let suspendedProjects = 0;

    for (const project of projects) {
      switch (project.status) {
        case EProjectStatus.OPENING:
          openProjects += 1;
          break;
        case EProjectStatus.ELABORATION:
          inProgressProjects += 1;
          break;
        case EProjectStatus.PROTOCOL:
          inProgressProjects += 1;
          break;
        case EProjectStatus.CONCLUSION:
          closedProjects += 1;
          break;
        case EProjectStatus.CANCELED:
          canceledProjects += 1;
          break;
        case EProjectStatus.SUSPENDED:
          suspendedProjects += 1;
          break;
      }
    }

    return {
      open: openProjects,
      in_progress: inProgressProjects,
      closed: closedProjects,
      canceled: canceledProjects,
      suspended: suspendedProjects
    };
  }

  private static formatLicenses(licenses: ListHistoryLicense[]) {
    return licenses.map((license) => ({
      id: license.idNav,
      title: license.license.title,
      operated_at: license.operatedAt,
      expired_at: license.expiredAt,
      days_before_notification: license.license.daysBeforeNotification,
      status: license.status,
      governance: {
        id: license.governance.idNav,
        title: license.governance.legalName,
        cnpj: license.governance.cnpj,
        state: {
          id: license.governance.city.state.idNav,
          name: license.governance.city.state.name
        },
        city: {
          id: license.governance.city.idNav,
          name: license.governance.city.name
        },
        governanceParent: license.governance.governanceParent
          ? {
              id: license.governance.governanceParent.idNav,
              title: license.governance.governanceParent.legalName,
              cnpj: license.governance.governanceParent.cnpj
            }
          : null
      },
      documents: license.documents.map((historyGovernanceLicenseDocument) => ({
        id: historyGovernanceLicenseDocument.document.idNav,
        title: historyGovernanceLicenseDocument.document.url
      })),
      created_at: license.createdAt,
      updated_at: license.updatedAt
    }));
  }
}
