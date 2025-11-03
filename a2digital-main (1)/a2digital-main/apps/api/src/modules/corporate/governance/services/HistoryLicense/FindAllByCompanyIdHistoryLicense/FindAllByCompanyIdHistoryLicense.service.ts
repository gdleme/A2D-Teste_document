import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import type { IHistoryLicensesRepository } from '../../../repositories/HistoryLicenseRepository/historyLicense.repository.interface';
import type { IFindAllByCompanyIdHistoryLicenseService } from './IFindAllByCompanyIdHistoryLicense.service';

@Injectable()
export class FindAllByCompanyIdHistoryLicenseService implements IFindAllByCompanyIdHistoryLicenseService {
  constructor(
    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,

    @Inject('ICompaniesRepository')
    private companiesRepository: ICompaniesRepository,

    @Inject('IHistoryLicensesRepository')
    private historyLicensesRepository: IHistoryLicensesRepository
  ) {}
  public async execute(params: IFindAllByCompanyIdHistoryLicenseService.Params): Promise<IFindAllByCompanyIdHistoryLicenseService.Result> {
    const { search, userId } = params;

    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new NotFoundException(`User with id = ${userId} not found`);
    }

    const company = await this.companiesRepository.findById(user.companyId);

    if (!company) {
      throw new NotFoundException(`Company with id = ${user.companyId} not found`);
    }

    return this.historyLicensesRepository.listByCompanyId({ companyId: company.id, search });
  }
}
