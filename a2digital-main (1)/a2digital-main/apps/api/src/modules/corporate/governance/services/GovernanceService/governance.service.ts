import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { type Company, type Governance, type User, UserTypes } from 'database';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { ICountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/ICountries.repository';
import type { IStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/IStates.repository';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { SerProService } from 'src/modules/serPro/serpro.service';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { UserRequestDTO } from 'src/shared/dtos/userRequest.dto';

import type { FindGovernanceResponse } from '../../dtos/FindGovernance.dto';
import type { ListGovernanceResponse } from '../../dtos/ListFilters.dto';
import { EGovernanceAdministratorProfileCode } from '../../enums/GovernanceAdministratorProfile.enum';
import type { ICNAERepository } from '../../repositories/CNAERepository';
import type { ICNPJStatusRepository } from '../../repositories/CNPJStatusRepository';
import type { ICompanyTypeRepository } from '../../repositories/CompanyTypeRepository';
import type { IGovernancesRepository } from '../../repositories/GovernancesRepository/governance.repository.interface';

@Injectable()
export class GovernanceService {
  constructor(
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,
    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository,
    @Inject('IStatesRepository')
    private readonly statesRepository: IStatesRepository,
    @Inject('ICountriesRepository')
    private readonly countriesRepository: ICountriesRepository,
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject('SerProService')
    private readonly serpro: SerProService,
    @Inject('CNAERepository')
    private readonly cnaeRepository: ICNAERepository,
    @Inject('CNPJStatusRepository')
    private readonly cnpjStatusRepository: ICNPJStatusRepository,
    @Inject('CompanyTypeRepository')
    private readonly companyTypeRepository: ICompanyTypeRepository
  ) {}

  public async create({
    cnpj,
    netOfficeClientId,
    notificationRecipients,
    governanceParentCnpj,
    user
  }: {
    cnpj: string;
    netOfficeClientId: string;
    user: UserRequestDTO;
    governanceParentCnpj?: string;
    notificationRecipients: string[];
  }): Promise<Governance> {
    let netOfficeClient = await this.companiesRepository.findByIdNav(netOfficeClientId);

    if (!netOfficeClient) {
      netOfficeClient = await this.companiesRepository.findByExternalId(netOfficeClientId);
    }

    if (!netOfficeClient) {
      throw new NotFoundException(`NetOffice client with id = ${netOfficeClientId} not found`);
    }

    const governanceByCompanyAlreadyExists = await this.governancesRepository.findByOwnerId(
      netOfficeClient.id
    );

    if (governanceByCompanyAlreadyExists.length > 0) {
      throw new ConflictException(`Governance with ownerId = ${netOfficeClient.id} already exists`);
    }

    const governanceAlreadyExists = await this.governancesRepository.findByCNPJ(cnpj);

    if (governanceAlreadyExists) {
      throw new ConflictException(`Governance with cnpj = ${cnpj} already exists`);
    }

    const userFound = await this.usersRepository.findUserById(user.idNav);

    if (!userFound) {
      throw new NotFoundException(`User with id = ${user.idNav} not found`);
    }

    const company = await this.serpro.execute(cnpj);

    if (!company) {
      throw new NotFoundException(`Company in serpro with cnpj = ${cnpj} not found`);
    }

    const country = await this.countriesRepository.findOrCreateByName(
      company.address.country.description
    );
    const state = await this.statesRepository.findOrCreateByNameAndCountry(
      company.address.state,
      country.id
    );
    const city = await this.citiesRepository.findOrCreateByNameAndState(
      company.address.city.description,
      state.id
    );

    const [cnpjStatus, mainCnae, companyType] = await Promise.all([
      this.cnpjStatusRepository.findByOrCreate(company.registrationStatus.code),
      this.cnaeRepository.findByOrCreate({
        code: company.mainCnae.code,
        title: company.mainCnae.description
      }),
      this.companyTypeRepository.findByOrCreate(company.legalNature.code)
    ]);

    const checkSecondaryCnaes = company.secondaryCnaes
      ? company.secondaryCnaes.map(({ code, description }) =>
          this.cnaeRepository.findByOrCreate({ code, title: description })
        )
      : [];

    const secondaryCnaes = await Promise.all(checkSecondaryCnaes);

    const administrators = company.administrators.map((administrator) => {
      const cnpj: string | undefined =
        administrator.typeAdministrator === '1' ? administrator.cpf : undefined;

      return {
        name: administrator.name,
        profile: EGovernanceAdministratorProfileCode[administrator.qualification],
        cnpj
      };
    });

    let governanceParentId = null;

    if (governanceParentCnpj) {
      const governance = await this.governancesRepository.findByCNPJ(governanceParentCnpj);

      if (!governance) {
        throw new NotFoundException(`Governance with cnpj = ${governanceParentCnpj} not found`);
      }

      governanceParentId = governance.id;
    }

    return this.governancesRepository.create({
      company,
      governanceParentId,
      companyId: netOfficeClient.id,
      createdBy: userFound.id,
      companyTypeId: companyType.id,
      cnpjStatusId: cnpjStatus.id,
      cnaeIds: [mainCnae.id, ...secondaryCnaes.map(({ id }) => id)],
      administrators,
      cityId: city?.id,
      stateId: state?.id,
      countryId: country?.id,
      notificationRecipients
    });
  }

  public async list(filters: {
    cnpj?: string;
    user: Partial<User>;
    page?: number;
    per?: number;
  }): Promise<ListGovernanceResponse[]> {
    // let company: Company;

    // const user = await this.usersRepository.findUserById(filters.userId);

    // if (!user) {
    //   throw new NotFoundException(`User with id = ${filters.userId} not found`);
    // }

    // if (user.type === UserTypes.CUSTOMER) {
    //   company = await this.companiesRepository.findByUserId(filters.userId);

    //   if (!company) {
    //     throw new NotFoundException(`User company with user id = ${filters.userId} not found`);
    //   }
    // }

    return this.governancesRepository.list({
      cnpj: filters.cnpj,
      user: filters.user,
      page: filters.page,
      per: filters.per
    });
  }

  public async findById(id: string): Promise<FindGovernanceResponse> {
    const governance = await this.governancesRepository.findById(id, {
      governanceNotificationRecipient: true,
      historyStateRegistrations: { take: 1, orderBy: { version: 'desc' } },
      historyMunicipalRegistrations: { take: 1, orderBy: { version: 'desc' } },
      cnaes: { select: { cnae: true }, take: 1, orderBy: { createdAt: 'desc' } },
      governanceAdministrators: {
        where: { leaveDate: null },
        take: 3,
        orderBy: { createdAt: 'desc' }
      },
      historyGovernanceLicenses: {
        include: { license: true },
        take: 3,
        orderBy: { createdAt: 'desc' }
      },
      childGovernances: {
        include: { city: { include: { state: true } } },
        take: 3,
        orderBy: { createdAt: 'desc' }
      },
      historyGovernanceBranches: {
        include: { city: { include: { state: true } } },
        take: 3,
        orderBy: { createdAt: 'desc' }
      }
    });

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${id} not found`);
    }

    return governance;
  }

  public async findByIdWitHistory(id: string) {
    const governance = await this.governancesRepository.findByIdWithHistory(id);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${id} not found`);
    }

    return governance;
  }

  public async listCnpj({ userId }: { userId: string }) {
    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    const company = await this.companiesRepository.findByUserId(userId);

    if (!company) {
      throw new NotFoundException(`Company with user id = ${userId} not found`);
    }

    return this.governancesRepository.listGovernanceCnpj({
      userType: user.type,
      companyId: company.id
    });
  }

  public async delete(id: string) {
    const governance = await this.governancesRepository.findById(id);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${id} not found`);
    }

    await this.governancesRepository.delete(id);
  }
}
