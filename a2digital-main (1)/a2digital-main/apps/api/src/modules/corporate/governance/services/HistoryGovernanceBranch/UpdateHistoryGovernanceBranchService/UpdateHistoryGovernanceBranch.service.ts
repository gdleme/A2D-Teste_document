import {
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import type { ICitiesRepository } from 'src/modules/addresses/repositories/CitiesRepository/ICities.repository';
import type { IGovernancesRepository } from '../../../repositories/GovernancesRepository/governance.repository.interface';
import type { IHistoryAddressesRepository } from '../../../repositories/HistoryAddressRepository/historyAddress.repository.interface';
import type { IHistoryNireAndCompanyTypesRepository } from '../../../repositories/HistoryNireAndCompanyTypeRepository/historyNireAndCompanyType.repository.interface';
import type { IUpdateHistoryGovernanceBranchService } from './IUpdateHistoryGovernanceBranch.service';

@Injectable()
export class UpdateHistoryGovernanceBranchService implements IUpdateHistoryGovernanceBranchService {
  constructor(
    @Inject('ICitiesRepository')
    private readonly citiesRepository: ICitiesRepository,
    @Inject('IGovernancesRepository')
    private readonly governancesRepository: IGovernancesRepository,
    @Inject('IHistoryAddressesRepository')
    private readonly historyAddressesRepository: IHistoryAddressesRepository,
    @Inject('IHistoryNireAndCompanyTypesRepository')
    private readonly historyNireAndCompanyTypesRepository: IHistoryNireAndCompanyTypesRepository
  ) {
  }

  public async execute(
    params: IUpdateHistoryGovernanceBranchService.Params
  ): Promise<IUpdateHistoryGovernanceBranchService.Result> {
    const { address, cityId, complement, editedBy, governanceId, nire, operatedAt, zipCode } = params;

    const governance = await this.governancesRepository.findByIdWithHistory(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found.`);
    }

    const city = await this.citiesRepository.findByIdNav(cityId);

    if (!city) {
      throw new NotFoundException(`City with id = ${cityId} not found.`);
    }

    if (governance.nire !== nire) {
      const existingNire = governance.historyNires.find((item) => item.nire === governance.nire);

      if (existingNire) {
        await this.historyNireAndCompanyTypesRepository.updateNire({
          nire,
          editedBy,
          operatedAt,
          id: existingNire.id,
          version: existingNire.version + 1
        });
      }
    }

    if (
      governance.cityId !== city.id ||
      zipCode !== governance.zipcode ||
      governance.address !== address ||
      complement !== governance.complement
    ) {
      const existingAddress = governance.historyAddresses.find((item) => item.address === governance.address);

      if (existingAddress) {
        await this.historyAddressesRepository.update({
          address,
          zipCode,
          editedBy,
          operatedAt,
          complement,
          cityId: city.id,
          id: existingAddress.id,
          version: existingAddress.version + 1
        });
      }
    }

    await this.governancesRepository.updateBranch({
      nire,
      address,
      complement,
      cityId: city.id,
      zipcode: zipCode,
      id: governance.id,
      updatedBy: editedBy
    });
  }
}
