import type { Governance } from 'database';

import type { UserRequestDTO } from '../../../../../shared/dtos/userRequest.dto';
import type { FindGovernanceResponse } from '../../dtos/FindGovernance.dto';
import type { IFindGovernanceWithHistories } from '../../dtos/FindGovernanceWithHistories.dto';
import type { ListGovernanceResponse } from '../../dtos/ListFilters.dto';
import { ECnpjStatusesTranslate } from '../../enums/CnpjStatuses.enum';
import { EGovernanceAdministratorProfileTranslate } from '../../enums/GovernanceAdministratorProfile.enum';
import { EStateRegistrationStatusTranslate } from '../../enums/StateRegistration.enum';
import type { IListAllGovernanceWithStateRegistrationService } from '../../services/GovernanceService/ListAllGovernanceWithStateRegistration';
import { HistoryGovernanceBranchFormatter } from './historyGovernanceBranch.formatter';
import { HistoryLicenseFormatter } from './historyLicense.formatter';
import { HistoryManagementFormatter } from './historyManagement.formatter';

export class GovernanceFormatter {
  public static handleCreate(governance: Governance) {
    const response = {};

    response['id'] = governance.idNav;

    response['legal_name'] = governance.legalName;

    return response;
  }

  public static handleListByVisitorOrOwner(data: ListGovernanceResponse[], user: UserRequestDTO) {
    const governances = [...GovernanceFormatter.handleList(data, user)];

    for (const governance of data) {
      const formatterGovernance = GovernanceFormatter.handleList(
        governance.childGovernances as ListGovernanceResponse[],
        user
      );

      governances.push(...formatterGovernance);
    }

    return governances;
  }

  public static handleList(governances: ListGovernanceResponse[], user?: UserRequestDTO) {
    return governances.map((governance) => {
      const response = {};

      response['id'] = governance.idNav;

      response['legal_name'] = governance.legalName;

      response['status'] = ECnpjStatusesTranslate[governance.cnpjStatus?.title] || 'Ativa';

      response['cnpj'] = governance.cnpj;

      response['company'] = { id: governance.owner.idNav, name: governance.owner.name };

      response['state_registration'] = governance.stateRegistration;

      const governanceParent = {};

      if (governance.governanceParent) {
        governanceParent['id'] = governance.governanceParent.idNav;

        governanceParent['cnpj'] = governance.governanceParent.cnpj;

        governanceParent['legal_name'] = governance.governanceParent.legalName;

        response['governance_parent'] = governanceParent;
      } else {
        response['governance_parent'] = null;
      }

      if (user?.type === 'CUSTOMER') {
        response['address'] = governance.address;

        response['zip_code'] = governance.zipcode;

        response['city'] = { id: governance.city.idNav, name: governance.city.name };

        response['state'] = { id: governance.city.state.idNav, name: governance.city.state.name };

        response['country'] = {
          id: governance.city.state.country.idNav,
          name: governance.city.state.country.name
        };
      }

      if (user?.type === 'CUSTOMER') {
        response['state_registration'] = null;

        if (governance.historyStateRegistrations?.length) {
          response['state_registration'] = {
            id: governance.historyStateRegistrations.at(0).idNav,
            state_registration: governance.historyStateRegistrations.at(0).stateRegistration,
            status:
              EStateRegistrationStatusTranslate[
                governance.historyStateRegistrations.at(0).status
              ] ?? null
          };
        }
      }

      if (user?.type === 'CUSTOMER') {
        response['municipal_registration'] = null;

        if (governance.historyMunicipalRegistrations?.length) {
          response['municipal_registration'] = {
            id: governance.historyMunicipalRegistrations.at(0).idNav,
            municipal_registration:
              governance.historyMunicipalRegistrations.at(0).municipalRegistration,
            status: governance.historyMunicipalRegistrations.at(0).status ?? null
          };
        }
      }

      response['is_active'] = governance.isActive;

      response['is_active_state_registration'] = governance.isActiveStateRegistration;

      response['is_active_state_registration_at'] = governance.isActiveStateRegistrationAt;

      response['is_active_municipal_registration'] = governance.isActiveMunicipalRegistration;

      response['is_active_municipal_registration_at'] = governance.isActiveMunicipalRegistrationAt;

      response['updated_at'] = governance.updatedAt;

      response['created_at'] = governance.createdAt;

      return response;
    });
  }

  public static handleUniqueDetails(governance: FindGovernanceResponse) {
    const response = {};

    response['id'] = governance.idNav;

    response['legal_name'] = governance.legalName;

    response['cnpj'] = governance.cnpj;

    response['status'] = ECnpjStatusesTranslate[governance.cnpjStatus?.title] ?? null;

    response['share_capital'] = governance.shareCapital;

    response['street_address'] = governance.address;

    response['city'] = governance.city.name;

    response['state'] = governance.city.state.name;

    response['company'] = { id: governance.owner.idNav, name: governance.owner.name };

    response['country'] = governance.city.state.country.name;

    response['zip_code'] = governance.zipcode;

    response['constitution_at'] = governance.constitutionAt;

    response['registration_at'] = governance.registrationAt;

    response['state_registration'] = governance.stateRegistration;

    response['company_type'] = governance.companyType?.title ?? null;

    response['nire'] = governance.nire;

    response['dissolution_at'] = governance.dissolutionAt;

    response['purpose'] = governance.purpose;

    response['is_active_state_registration'] = governance.isActiveStateRegistration;

    response['is_active_state_registration_at'] = governance.isActiveStateRegistrationAt;

    response['is_active_municipal_registration'] = governance.isActiveMunicipalRegistration;

    response['is_active_municipal_registration_at'] = governance.isActiveMunicipalRegistrationAt;

    response['updated_at'] = governance.updatedAt;

    response['notification_recipients'] = governance.governanceNotificationRecipient?.map(
      (item) => item.email
    );

    response['management'] = governance.governanceAdministrators.map((item) => {
      if (item.leaveDate !== null) return;

      const managementResponse = {};

      managementResponse['id'] = item.idNav;

      managementResponse['profile'] = EGovernanceAdministratorProfileTranslate[item.profile];

      managementResponse['name'] = item.name;

      managementResponse['cnpj'] = item.cnpj;

      managementResponse['operated_at'] = item.operatedAt;

      managementResponse['leave_date'] = item.leaveDate;

      managementResponse['term_start_date'] = item.termEndDate;

      managementResponse['term_end_date'] = item.termEndDate;

      return managementResponse;
    });

    response['cnae'] = governance.cnaes[0]?.cnae.title;

    response['branches'] = [];

    governance.childGovernances.forEach((branch) => {
      if (!response['branches'].some((item) => item.cnpj === branch.cnpj)) {
        response['branches'].push({
          id: branch.idNav,
          cnpj: branch.cnpj,
          street_address: branch.address,
          city: branch.city.name,
          is_governance_parent: true,
          state: branch.city.state.name,
          created_at: branch.createdAt,
          updated_at: branch.updatedAt
        });
      }
    });

    governance.historyGovernanceBranches.forEach((branch) => {
      if (!response['branches'].some((item) => item.cnpj === branch.cnpj)) {
        response['branches'].push({
          id: branch.idNav,
          cnpj: branch.cnpj,
          street_address: branch.address,
          city: branch.city.name,
          is_governance_parent: false,
          state: branch.city.state.name,
          created_at: branch.registrationAt,
          updated_at: branch.updatedAt
        });
      }
    });

    response['licenses'] = governance.historyGovernanceLicenses
      .map((license) => {
        const licenseResponse = {};

        licenseResponse['id'] = license?.idNav;

        licenseResponse['created_at'] = license.operatedAt;

        licenseResponse['expired_at'] = license?.expiredAt;

        licenseResponse['title'] = license?.license.title;

        return licenseResponse;
      })
      .filter((license) => license);

    response['state_registrations'] = governance?.historyStateRegistrations?.map((item) => ({
      id: item.idNav,
      state_registration: item.stateRegistration,
      status: item.status,
      company_size: item.companySize,
      main_economic_activity: item.mainEconomicActivity,
      registration_status_at: item.registrationStatusAt,
      state_registration_type: item.stateRegistrationType,
      tax_regime: item.taxRegime,
      operated_at: item.operatedAt,
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));

    response['municipal_registrations'] = governance?.historyMunicipalRegistrations?.map(
      (item) => ({
        id: item.idNav,
        municipal_registration: item.municipalRegistration,
        status: item.status,
        contact: item.contact,
        counter_data: item.counterData,
        created_at: item.createdAt,
        updated_at: item.updatedAt
      })
    );

    return response;
  }

  public static handleUnique(governance: Governance) {
    return {
      id: governance.idNav,
      cnpj: governance.cnpj,
      legal_name: governance.legalName,
      nire: governance.nire,
      stocks: governance.stocks,
      purpose: governance.purpose,
      address: governance.address,
      is_active: governance.isActive,
      purpose_at: governance.purposeAt,
      complement: governance.complement,
      holded_stock: governance.holdedStock,
      share_capital: governance.shareCapital,
      state_registration: governance.stateRegistration,
      status: ECnpjStatusesTranslate[governance['cnpjStatus']['title']],
      is_active_state_registration: governance.isActiveStateRegistration,
      is_active_state_registration_at: governance.isActiveStateRegistrationAt,
      is_active_municipal_registration: governance.isActiveMunicipalRegistration,
      is_active_municipal_registration_at: governance.isActiveMunicipalRegistrationAt
    };
  }

  public static handleExtract(governance: IFindGovernanceWithHistories) {
    return {
      id: governance.idNav,
      cnpj: governance.cnpj,
      status: governance.cnpjStatus.title,
      legal_name: governance.legalName,
      state_registration: governance.stateRegistration,
      registration_at: governance.registrationAt,
      constitution_at: governance.constitutionAt,
      cnpj_statuses: governance.historyCnpjStatus.map((cnpjStatus) => ({
        id: cnpjStatus.idNav,
        status: ECnpjStatusesTranslate[cnpjStatus.cnpjStatus.title],
        operated_at: cnpjStatus.operatedAt
      })),
      nires: governance.historyNires.map((nire) => ({
        id: nire.idNav,
        nire: nire.nire,
        operated_at: nire.operatedAt
      })),
      addresses: governance.historyAddresses.map((address) => ({
        id: address.idNav,
        operated_at: address.operatedAt,
        address: `${address.address}, ${address.city.name}, ${address.city.state.name} - ${address.city.state.country.name}`
      })),
      share_capitals: governance.historyShareCapitals.map((shareCapital) => ({
        id: shareCapital.idNav,
        operated_at: shareCapital.operatedAt,
        amount: shareCapital.amount,
        stock: shareCapital.stock,
        holded_stock: shareCapital.holdedStock,
        share_capital_type: shareCapital.shareCapitalType
      })),
      cnaes: governance.historyGovernanceCnaes.map(({ idNav, cnae, operatedAt }) => ({
        id: idNav,
        code: cnae.code,
        cnae: cnae.title,
        operated_at: operatedAt
      })),
      purposes: governance.historyObjectPurpose.map(({ idNav, operatedAt, objectPurpose }) => ({
        id: idNav,
        operated_at: operatedAt,
        purpose: objectPurpose
      })),
      management: new HistoryManagementFormatter().handleExtract(
        governance.historyGovernanceAdministrator
      ),
      branches: new HistoryGovernanceBranchFormatter().handleExtract(
        governance.historyGovernanceBranches
      ),
      licenses: new HistoryLicenseFormatter().handleExtract(governance.historyGovernanceLicenses)
    };
  }

  public static async handleListAllWithStateRegistration(
    governances: IListAllGovernanceWithStateRegistrationService.Result
  ) {
    return governances.map((governance) => ({
      id: governance.idNav,
      legal_name: governance.legalName,
      cnpj: governance.cnpj,
      state_registration: governance.stateRegistration,
      status_state_registration: governance.historyStateRegistrations.at(0)?.status
        ? EStateRegistrationStatusTranslate[governance.historyStateRegistrations.at(0)?.status]
        : null,
      registration_status_at:
        governance.historyStateRegistrations.at(0)?.registrationStatusAt ?? null,
      company: {
        id: governance.owner.idNav,
        name: governance.owner.name
      },
      is_active_state_registration: governance.isActiveStateRegistration,
      is_active_state_registration_at: governance.isActiveStateRegistrationAt,
      created_at: governance.historyStateRegistrations.at(0)?.createdAt ?? governance.createdAt,
      updated_at: governance.historyStateRegistrations.at(0)?.updatedAt ?? governance.updatedAt
    }));
  }
}
