import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ICountriesRepository } from 'src/modules/addresses/repositories/CountriesRepository/ICountries.repository';
import type { IStatesRepository } from 'src/modules/addresses/repositories/StatesRepository/IStates.repository';

import type { ICitiesRepository } from '../../../../../addresses/repositories/CitiesRepository/ICities.repository';
import type { SerProService } from '../../../../../serPro/serpro.service';
import { EGovernanceAdministratorProfileCode } from '../../../enums/GovernanceAdministratorProfile.enum';
import type { ICNAERepository } from '../../../repositories/CNAERepository';
import type { ICNPJStatusRepository } from '../../../repositories/CNPJStatusRepository';
import type { ICompanyTypeRepository } from '../../../repositories/CompanyTypeRepository';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { ICreateHistoryGovernanceBranchService } from './ICreateHistoryGovernanceBranch.service';

@Injectable()
export class CreateHistoryGovernanceBranchService implements ICreateHistoryGovernanceBranchService {
  constructor(
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository,
    @Inject('IStatesRepository')
    private readonly statesRepository: IStatesRepository,
    @Inject('ICountriesRepository')
    private readonly countriesRepository: ICountriesRepository,
    @Inject('CNPJStatusRepository')
    private readonly cnpjStatusRepository: ICNPJStatusRepository,
    @Inject('CNAERepository')
    private readonly cnaeRepository: ICNAERepository,
    @Inject('CompanyTypeRepository')
    private readonly companyTypeRepository: ICompanyTypeRepository,

    @Inject('SerProService')
    private readonly serProService: SerProService
  ) {}

  public async execute(params: ICreateHistoryGovernanceBranchService.Params): Promise<ICreateHistoryGovernanceBranchService.Result> {
    const governanceAlreadyExists = await this.governancesRepository.findByCNPJ(params.cnpj);

    if (governanceAlreadyExists) {
      throw new ConflictException(`Governance with cnpj = ${params.cnpj} already exists`);
    }

    const company = await this.serProService.execute(params.cnpj);

    if (!company) {
      throw new NotFoundException(`Company in serPro with cnpj = ${params.cnpj} not found`);
    }

    const country = await this.countriesRepository.findOrCreateByName(company.address.country.description);
    const state = await this.statesRepository.findOrCreateByNameAndCountry(company.address.state, country.id);
    const city = await this.citiesRepository.findOrCreateByNameAndState(company.address.city.description, state.id);

    const [cnpjStatus, mainCnae, companyType] = await Promise.all([
      this.cnpjStatusRepository.findByOrCreate(company.registrationStatus.code),
      this.cnaeRepository.findByOrCreate({
        code: company.mainCnae.code,
        title: company.mainCnae.description
      }),
      this.companyTypeRepository.findByOrCreate(company.legalNature.code)
    ]);

    const checkSecondaryCnaes = company.secondaryCnaes
      ? company.secondaryCnaes.map(({ code, description }) => this.cnaeRepository.findByOrCreate({ code, title: description }))
      : [];

    const secondaryCnaes = await Promise.all(checkSecondaryCnaes);

    const administrators = company.administrators.map((administrator) => {
      const cnpj: string | undefined = administrator.typeAdministrator === '1' ? administrator.cpf : undefined;

      return {
        name: administrator.name,
        profile: EGovernanceAdministratorProfileCode[administrator.qualification],
        cnpj
      };
    });

    await this.governancesRepository.create({
      company,
      administrators,
      cityId: city?.id,
      stateId: state?.id,
      countryId: country?.id,
      notificationRecipients: [],
      createdBy: params.createdBy,
      cnpjStatusId: cnpjStatus.id,
      companyTypeId: companyType.id,
      companyId: params.netOfficeClientId,
      governanceParentId: params.governanceId,
      cnaeIds: [mainCnae.id, ...secondaryCnaes.map(({ id }) => id)]
    });
  }
}
