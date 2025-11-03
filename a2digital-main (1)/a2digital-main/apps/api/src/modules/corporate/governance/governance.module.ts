import { Module, forwardRef } from '@nestjs/common';
import { MailService } from 'mail';
import { SintegraWSModule } from 'sintegraws';
import { AddressesModule } from 'src/modules/addresses/addresses.module';
import { DocumentModule } from 'src/modules/documents/document.module';
import { LicenseModule } from 'src/modules/licenses/license.module';
import { UserModule } from 'src/modules/users/user.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import { XlsxModule } from 'src/shared/xlsx/xlsx.module';
import { StorageModule } from 'storage';

import { CompanyModule } from '../../companies/company.module';
import { SerProModule } from '../../serPro/serpro.module';
import { GovernanceFormatter } from './helpers/formatters/governance.formatter';
import { HistoryAddressFormatter } from './helpers/formatters/historyAddress.formatter';
import { HistoryCnaesFormatter } from './helpers/formatters/historyCnaes.formatter';
import { HistoryGovernanceBranchFormatter } from './helpers/formatters/historyGovernanceBranch.formatter';
import { HistoryLegalNameFormatter } from './helpers/formatters/historyLegalName.formatter';
import { HistoryLicenseFormatter } from './helpers/formatters/historyLicense.formatter';
import { HistoryManagementFormatter } from './helpers/formatters/historyManagement.formatter';
import { HistoryMunicipalRegistrationFormatter } from './helpers/formatters/historyMunicipalRegistration.formatter';
import { HistoryNireAndCompanyTypeFormatter } from './helpers/formatters/historyNireAndCompanyType.formatter';
import { HistoryPurposeFormatter } from './helpers/formatters/historyPurpose.formatter';
import { HistoryShareCapitalFormatter } from './helpers/formatters/historyShareCapital.formatter';
import { HistoryStateRegistrationsFormatter } from './helpers/formatters/historyStateRegistration.formatter';
import { GovernanceController } from './http/GovernanceController/governance.controller';
import { HistoryAddressController } from './http/HistoryAddressController/historyAddress.controller';
import { HistoryCnaesController } from './http/HistoryCnaesController/historyCnaes.controller';
import { HistoryGovernanceBranchController } from './http/HistoryGovernanceBranchController/historyGovernanceBranch.controller';
import { HistoryLegalNameController } from './http/HistoryLegalNameController/historyLegalName.controller';
import { HistoryLicenseController } from './http/HistoryLicenseController/historyLicense.controller';
import { HistoryManagementController } from './http/HistoryManagementController/historyManagement.controller';
import { HistoryMunicipalRegistrationController } from './http/HistoryMunicipalRegistrationController/HistoryMunicipalRegistration.controller';
import { HistoryNireAndCompanyTypeController } from './http/HistoryNireAndCompanyTypeController/historyNireAndCompanyType.controller';
import { HistoryPurposeController } from './http/HistoryPurposeController/historyPurpose.controller';
import { HistoryShareCapitalController } from './http/HistoryShareCapitalController/historyShareCapital.controller';
import { HistoryStateRegistrationController } from './http/HistoryStateRegistrationController/historyStateRegistration.controller';
import { PostgresCNAERepository } from './repositories/CNAERepository';
import { PostgresCNPJStatusRepository } from './repositories/CNPJStatusRepository';
import { PostgresCompanyTypeRepository } from './repositories/CompanyTypeRepository';
import { GovernancesRepository } from './repositories/GovernancesRepository/implementations/governance.repository';
import { HistoryAddressesRepository } from './repositories/HistoryAddressRepository/implementations/historyAddress.repository';
import { HistoryCnaesRepository } from './repositories/HistoryCnaesRepository/implementations/historyCnaes.repository';
import { HistoryGovernanceBranchesRepository } from './repositories/HistoryGovernanceBranchRepository/implementations/historyGovernanceBranches.repository';
import { HistoryLegalNamesRepository } from './repositories/HistoryLegalNameRepository/implementations/historyLegalName.repository';
import { HistoryLicensesRepository } from './repositories/HistoryLicenseRepository/implementations/historyLicense.repository';
import { HistoryManagementsRepository } from './repositories/HistoryManagementRepository/implementations/historyManagement.repository';
import {
  HistoryMunicipalRegistrationsRepository,
  IHistoryMunicipalRegistrationsRepositoryToken
} from './repositories/HistoryMunicipalRegistrationRepository';
import { HistoryNireAndCompanyTypesRepository } from './repositories/HistoryNireAndCompanyTypeRepository/implementations/historyNireAndCompanyType.repository';
import { HistoryPurposesRepository } from './repositories/HistoryPurposeRepository/implementations/historyPurpose.repository';
import { HistoryShareCapitalsRepository } from './repositories/HistoryShareCapitalRepository/implementations/historyShareCapital.repository';
import { HistoryStateRegistrationsRepository } from './repositories/HistoryStateRegistrationRepository/implementations/historyStateRegistration.repository';
import {
  BulkCreateGovernanceService,
  IBulkCreateGovernanceServiceToken
} from './services/GovernanceService/BulkCreateGovernance';
import {
  FindGovernanceByIdService,
  IFindGovernanceByIdServiceToken
} from './services/GovernanceService/FindGovernanceByIdService';
import {
  IListAllGovernanceWithStateRegistrationServiceToken,
  ListAllGovernanceWithStateRegistrationService
} from './services/GovernanceService/ListAllGovernanceWithStateRegistration';
import {
  IUpdateGovernanceServiceToken,
  UpdateGovernanceService
} from './services/GovernanceService/UpdateGovernanceService';
import { GovernanceService } from './services/GovernanceService/governance.service';
import { HistoryAddressService } from './services/HistoryAddress/historyAddress.service';
import { HistoryCnaesService } from './services/HistoryCnaes/historyCnaes.service';
import {
  BulkCreateHistoryGovernanceBranchService,
  IBulkCreateHistoryGovernanceBranchServiceToken
} from './services/HistoryGovernanceBranch/BulkCreateHistoryGovernanceBranchService';
import {
  CreateHistoryGovernanceBranchService,
  ICreateHistoryGovernanceBranchServiceToken
} from './services/HistoryGovernanceBranch/CreateHistoryGovernanceBranchService';
import {
  IUpdateHistoryGovernanceBranchServiceToken,
  UpdateHistoryGovernanceBranchService
} from './services/HistoryGovernanceBranch/UpdateHistoryGovernanceBranchService';
import { HistoryGovernanceBranchService } from './services/HistoryGovernanceBranch/historyGovernanceBranch.service';
import { HistoryLegalNameService } from './services/HistoryLegalName/historyLegalName.service';
import {
  BulkCreateHistoryLicenseService,
  IBulkCreateHistoryLicenseServiceToken
} from './services/HistoryLicense/BulkCreateHistoryLicense';
import {
  CreateHistoryLicenseService,
  ICreateHistoryLicenseServiceToken
} from './services/HistoryLicense/CreateHistoryLicense';
import {
  FindAllByCompanyIdHistoryLicenseService,
  IFindAllByCompanyIdHistoryLicenseServiceToken
} from './services/HistoryLicense/FindAllByCompanyIdHistoryLicense';
import {
  IUpdateHistoryLicenseServiceToken,
  UpdateHistoryLicenseService
} from './services/HistoryLicense/UpdateHistoryLicense';
import { HistoryLicenseService } from './services/HistoryLicense/historyLicense.service';
import { HistoryManagementService } from './services/HistoryManagement/historyManagement.service';
import {
  CreateHistoryMunicipalRegistrationService,
  ICreateHistoryMunicipalRegistrationServiceToken
} from './services/HistoryMunicipalRegistration/CreateHistoryMunicipalRegistration';
import {
  IListByGovernanceIdHistoryMunicipalRegistrationServiceToken,
  ListByGovernanceIdHistoryMunicipalRegistrationService
} from './services/HistoryMunicipalRegistration/ListByGovernanceIdHistoryMunicipalRegistration';
import { CreateHistoryNireService } from './services/HistoryNire/CreateHistoryNire.service';
import { ICreateHistoryNireServiceToken } from './services/HistoryNire/ICreateHistoryNire.service';
import { HistoryNireAndCompanyTypeService } from './services/HistoryNireAndCompanyType/historyNireAndCompanyType.service';
import { HistoryPurposeService } from './services/HistoryPurpose/historyPurpose.service';
import { HistoryShareCapitalService } from './services/HistoryShareCapital/historyShareCapital.service';
import {
  CreateHistoryStateRegistrationService,
  ICreateHistoryStateRegistrationServiceToken
} from './services/HistoryStateRegistration/CreateHistoryStateRegistration';
import {
  IRevalidateHistoryStateRegistrationServiceToken,
  RevalidateHistoryStateRegistrationService
} from './services/HistoryStateRegistration/RevalidateHistoryStateRegistration';
import { HistoryStateRegistrationService } from './services/HistoryStateRegistration/historyStateRegistration.service';

@Module({
  imports: [
    SerProModule,
    CompanyModule,
    XlsxModule,
    DocumentModule,
    AddressesModule,
    StorageModule,
    LicenseModule,
    SintegraWSModule,
    forwardRef(() => UserModule)
  ],
  providers: [
    PrismaService,
    GovernanceService,
    MailService,
    GovernanceFormatter,
    HistoryLegalNameFormatter,
    HistoryShareCapitalFormatter,
    HistoryAddressFormatter,
    HistoryCnaesService,
    HistoryGovernanceBranchService,
    HistoryLegalNameService,
    HistoryLicenseService,
    HistoryNireAndCompanyTypeService,
    HistoryShareCapitalService,
    HistoryPurposeService,
    HistoryCnaesService,
    HistoryAddressService,
    HistoryManagementService,
    XlsxService,
    HistoryNireAndCompanyTypeFormatter,
    HistoryCnaesFormatter,
    HistoryLicenseFormatter,
    HistoryGovernanceBranchFormatter,
    HistoryPurposeFormatter,
    HistoryManagementFormatter,
    HistoryStateRegistrationsFormatter,
    HistoryMunicipalRegistrationFormatter,
    HistoryAddressService,
    HistoryCnaesService,
    HistoryGovernanceBranchService,
    HistoryLegalNameService,
    HistoryLicenseService,
    HistoryNireAndCompanyTypeService,
    HistoryShareCapitalService,
    GovernancesRepository,
    PostgresCompanyTypeRepository,
    PostgresCNAERepository,
    PostgresCNPJStatusRepository,
    HistoryStateRegistrationService,
    {
      provide: 'CompanyTypeRepository',
      useClass: PostgresCompanyTypeRepository
    },
    {
      provide: 'CNAERepository',
      useClass: PostgresCNAERepository
    },
    {
      provide: 'CNPJStatusRepository',
      useClass: PostgresCNPJStatusRepository
    },
    {
      provide: 'IHistoryStateRegistrationsRepository',
      useClass: HistoryStateRegistrationsRepository
    },
    {
      provide: 'IGovernancesRepository',
      useClass: GovernancesRepository
    },
    {
      provide: 'IGovernanceService',
      useClass: GovernanceService
    },
    {
      provide: 'IHistoryLegalNamesRepository',
      useClass: HistoryLegalNamesRepository
    },
    {
      provide: 'IHistoryShareCapitalsRepository',
      useClass: HistoryShareCapitalsRepository
    },
    {
      provide: 'IHistoryAddressesRepository',
      useClass: HistoryAddressesRepository
    },
    {
      provide: 'IHistoryNireAndCompanyTypesRepository',
      useClass: HistoryNireAndCompanyTypesRepository
    },
    {
      provide: 'IHistoryCnaesRepository',
      useClass: HistoryCnaesRepository
    },
    {
      provide: 'IHistoryLicensesRepository',
      useClass: HistoryLicensesRepository
    },
    {
      provide: 'IHistoryGovernanceBranchesRepository',
      useClass: HistoryGovernanceBranchesRepository
    },
    {
      provide: 'IHistoryPurposesRepository',
      useClass: HistoryPurposesRepository
    },
    {
      provide: 'IHistoryManagementsRepository',
      useClass: HistoryManagementsRepository
    },
    {
      provide: IHistoryMunicipalRegistrationsRepositoryToken,
      useClass: HistoryMunicipalRegistrationsRepository
    },
    {
      provide: IBulkCreateGovernanceServiceToken,
      useClass: BulkCreateGovernanceService
    },
    {
      provide: IUpdateGovernanceServiceToken,
      useClass: UpdateGovernanceService
    },

    {
      provide: ICreateHistoryLicenseServiceToken,
      useClass: CreateHistoryLicenseService
    },
    {
      provide: IFindAllByCompanyIdHistoryLicenseServiceToken,
      useClass: FindAllByCompanyIdHistoryLicenseService
    },
    {
      provide: IBulkCreateHistoryLicenseServiceToken,
      useClass: BulkCreateHistoryLicenseService
    },
    {
      provide: IUpdateHistoryLicenseServiceToken,
      useClass: UpdateHistoryLicenseService
    },

    {
      provide: ICreateHistoryGovernanceBranchServiceToken,
      useClass: CreateHistoryGovernanceBranchService
    },
    {
      provide: IBulkCreateHistoryGovernanceBranchServiceToken,
      useClass: BulkCreateHistoryGovernanceBranchService
    },
    {
      provide: IUpdateHistoryGovernanceBranchServiceToken,
      useClass: UpdateHistoryGovernanceBranchService
    },

    {
      provide: ICreateHistoryNireServiceToken,
      useClass: CreateHistoryNireService
    },

    {
      provide: ICreateHistoryStateRegistrationServiceToken,
      useClass: CreateHistoryStateRegistrationService
    },
    {
      provide: IRevalidateHistoryStateRegistrationServiceToken,
      useClass: RevalidateHistoryStateRegistrationService
    },
    {
      provide: IListAllGovernanceWithStateRegistrationServiceToken,
      useClass: ListAllGovernanceWithStateRegistrationService
    },
    {
      provide: ICreateHistoryMunicipalRegistrationServiceToken,
      useClass: CreateHistoryMunicipalRegistrationService
    },
    {
      provide: IListByGovernanceIdHistoryMunicipalRegistrationServiceToken,
      useClass: ListByGovernanceIdHistoryMunicipalRegistrationService
    },
    {
      provide: IFindGovernanceByIdServiceToken,
      useClass: FindGovernanceByIdService
    }
  ],
  exports: [
    'IGovernancesRepository',
    'IHistoryLegalNamesRepository',
    'IHistoryShareCapitalsRepository',
    'IHistoryAddressesRepository',
    'IHistoryNireAndCompanyTypesRepository',
    'IHistoryCnaesRepository',
    'IHistoryLicensesRepository',
    'IHistoryGovernanceBranchesRepository',
    'IHistoryPurposesRepository',
    'IHistoryManagementsRepository',
    'IHistoryCnaesRepository'
  ],
  controllers: [
    GovernanceController,
    HistoryLegalNameController,
    HistoryAddressController,
    HistoryCnaesController,
    HistoryNireAndCompanyTypeController,
    HistoryLicenseController,
    HistoryManagementController,
    HistoryPurposeController,
    HistoryShareCapitalController,
    HistoryGovernanceBranchController,
    HistoryStateRegistrationController,
    HistoryMunicipalRegistrationController
  ]
})
export class GovernanceModule {}
