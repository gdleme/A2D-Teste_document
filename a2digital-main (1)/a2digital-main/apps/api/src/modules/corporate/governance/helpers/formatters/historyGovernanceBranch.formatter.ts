import type { IFindByIdWithChildGovernancesResponse } from '../../dtos/FindGovernance.dto';
import type { ListHistoryGovernanceBranch } from '../../dtos/ListHistoryGovernanceBranch.dto';

export class HistoryGovernanceBranchFormatter {
  public handleList(governance: IFindByIdWithChildGovernancesResponse) {
    const historyBranches = [];

    governance.childGovernances.forEach((historyGovernanceBranch) => {
      if (!historyBranches.some((item) => item.cnpj === historyGovernanceBranch.cnpj)) {
        historyBranches.push({
          id: historyGovernanceBranch.idNav,
          cnpj: historyGovernanceBranch.cnpj,
          street_address: historyGovernanceBranch.address,
          complement: historyGovernanceBranch.complement,
          legal_name: historyGovernanceBranch.legalName,
          zip_code: historyGovernanceBranch.zipcode,
          nire: historyGovernanceBranch.nire,
          is_governance: true,
          city: {
            id: historyGovernanceBranch.city.idNav,
            name: historyGovernanceBranch.city.name
          },
          state: {
            id: historyGovernanceBranch.city.state.idNav,
            name: historyGovernanceBranch.city.state.name
          },
          country: {
            id: historyGovernanceBranch.city.state.country.idNav,
            name: historyGovernanceBranch.city.state.country.name
          },
          purpose: historyGovernanceBranch.purpose,
          registration_at: historyGovernanceBranch.registrationAt,
          dissolution_at: historyGovernanceBranch.dissolutionAt,
          constitution_at: historyGovernanceBranch.constitutionAt,
          updated_at: historyGovernanceBranch.updatedAt,
          created_at: historyGovernanceBranch.createdAt,
          edited_at: historyGovernanceBranch.updatedAt,
          created_by_user: {
            id: historyGovernanceBranch.createdByUser.idNav,
            name: historyGovernanceBranch.createdByUser.name
          },
          edited_by_user: historyGovernanceBranch.updatedByUser && {
            id: historyGovernanceBranch.updatedByUser.idNav,
            name: historyGovernanceBranch.updatedByUser.name
          }
        });
      }
    });

    governance.historyGovernanceBranches.forEach((historyGovernanceBranch) => {
      if (!historyBranches.some((item) => item.cnpj === historyGovernanceBranch.cnpj)) {
        historyBranches.push({
          id: historyGovernanceBranch.idNav,
          cnpj: historyGovernanceBranch.cnpj,
          street_address: historyGovernanceBranch.address,
          complement: historyGovernanceBranch.complement,
          legal_name: null,
          zip_code: historyGovernanceBranch.zipcode,
          nire: historyGovernanceBranch.nire,
          is_governance: false,
          city: {
            id: historyGovernanceBranch.city.idNav,
            name: historyGovernanceBranch.city.name
          },
          state: {
            id: historyGovernanceBranch.city.state.idNav,
            name: historyGovernanceBranch.city.state.name
          },
          country: {
            id: historyGovernanceBranch.city.state.country.idNav,
            name: historyGovernanceBranch.city.state.country.name
          },
          purpose: historyGovernanceBranch.purpose,
          registration_at: historyGovernanceBranch.registrationAt,
          dissolution_at: historyGovernanceBranch.dissolutionAt,
          constitution_at: historyGovernanceBranch.constitutionAt,
          updated_at: historyGovernanceBranch.updatedAt,
          created_at: historyGovernanceBranch.createdAt,
          edited_at: historyGovernanceBranch.updatedAt,
          created_by_user: {
            id: historyGovernanceBranch.createdByUser.idNav,
            name: historyGovernanceBranch.createdByUser.name
          },
          edited_by_user: historyGovernanceBranch.editedByUser && {
            id: historyGovernanceBranch.editedByUser.idNav,
            name: historyGovernanceBranch.editedByUser.name
          }
        });
      }
    });

    return historyBranches;
  }

  public handleExtract(historyBranches: ListHistoryGovernanceBranch[]) {
    const closedBranches = historyBranches
      .filter(({ dissolutionAt }) => dissolutionAt)
      .map(({ idNav, dissolutionAt, cnpj, address, city }) => ({
        id: idNav,
        date: dissolutionAt,
        operation: 'Fechamento',
        address: `${address} - ${city.name} - ${city.state.name}`,
        cnpj
      }));

    const openBranches = historyBranches.map(({ idNav, registrationAt, cnpj, address, city }) => ({
      id: idNav,
      date: registrationAt,
      operation: 'Abertura',
      address: `${address} - ${city.name} - ${city.state.name}`,
      cnpj
    }));

    const sortedBranches = [...closedBranches, ...openBranches].sort(
      (itemA, itemB) => new Date(itemA.date).getTime() - new Date(itemB.date).getTime()
    );

    return sortedBranches;
  }
}
