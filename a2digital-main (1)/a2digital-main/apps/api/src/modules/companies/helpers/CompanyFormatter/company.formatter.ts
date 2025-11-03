import type { IShowCompanyDTO } from '../../dtos';
import type { Company } from '../../entities/Company.entity';

export class CompanyFormatter {
  public handleListNames(data: Partial<Company>[]): IShowCompanyDTO[] {
    return data.map((item) => ({
      id: item.idNav,
      name: item.name,
      document: item.document,
      netofficeIntegration: item.netofficeIntegration,
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));
  }

  public handle(data: Company): IShowCompanyDTO {
    return {
      id: data.idNav,
      name: data.name,
      document: data.document,
      netofficeIntegration: data.netofficeIntegration,
      created_at: data.createdAt,
      updated_at: data.updatedAt
    };
  }

  public formatListWithProjects({ companies }: { companies: Array<Partial<Company>> }): any {
    const formatter = companies.map((company) => {
      const companyProjects = company.projects?.map((project) => {
        const scopes =
          project?.scopes?.map((scope) => {
            const totalPending = scope.tasks.reduce((acc, task) => {
              return acc + Number(task.billing?.pendingBilling || 0);
            }, 0);

            return {
              id: scope.idNav,
              title: scope?.title,
              total_pending_billing: totalPending,
              tasks:
                scope?.tasks?.map((task) => {
                  return {
                    id: task.idNav,
                    title: task.title,
                    status: task.status,
                    uf: task.serviceUF,
                    protocol: task?.taskPendencies?.at(0)?.protocol?.code,
                    observations: task?.taskPendencies?.at(0)?.title,
                    pending_billing: task.billing?.pendingBilling
                      ? Number(task.billing?.pendingBilling)
                      : 0,
                    city: task.serviceCity,
                    updated_at: task.updatedAt
                  };
                }) || []
            };
          }) || [];

        return {
          id: project.idNav,
          title: `[${project.comercialTicketNumber}] ${project.title}`,
          status: project.status,
          squad: project.squad?.name,
          squad_leader: project.squad?.leader,
          payment_method: project.paymentMethod?.title,
          proposal: project?.projectCommercials?.[0]?.dealQuote?.externalId,
          document_url: project?.projectCommercials?.[0]?.dealQuote?.documentUrl,
          scopes,
          created_at: project.createdAt
        };
      });

      return {
        id: company.idNav,
        name: company.name,
        projects: companyProjects,
        created_at: company.createdAt,
        updated_at: company.updatedAt
      };
    });

    return formatter;
  }
}
