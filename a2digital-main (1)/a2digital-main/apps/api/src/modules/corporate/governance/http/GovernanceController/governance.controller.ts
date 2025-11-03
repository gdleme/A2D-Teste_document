import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { StateRegistrationStatus } from 'database';
import type { Request, Response } from 'express';

import type { GovernanceService } from 'src/modules/corporate/governance/services/GovernanceService/governance.service';

import type {
  CreateGovernance,
  ListAllGovernancesWithHistoryStateRegistration,
  UpdateGovernance
} from 'src/modules/corporate/governance/validators/governance.validator';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

import { ECreateAction } from '../../enums/CreateAction.enum';
import { EUpdateAction } from '../../enums/UpdateAction.enum';
import { GovernanceFormatter } from '../../helpers/formatters/governance.formatter';
import {
  type IBulkCreateGovernanceService,
  IBulkCreateGovernanceServiceToken
} from '../../services/GovernanceService/BulkCreateGovernance';
import {
  type IFindGovernanceByIdService,
  IFindGovernanceByIdServiceToken
} from '../../services/GovernanceService/FindGovernanceByIdService';
import {
  type IListAllGovernanceWithStateRegistrationService,
  IListAllGovernanceWithStateRegistrationServiceToken
} from '../../services/GovernanceService/ListAllGovernanceWithStateRegistration';
import {
  type IUpdateGovernanceService,
  IUpdateGovernanceServiceToken
} from '../../services/GovernanceService/UpdateGovernanceService';
import { HistoryAddressService } from '../../services/HistoryAddress/historyAddress.service';
import { HistoryCnaesService } from '../../services/HistoryCnaes/historyCnaes.service';
import {
  type IBulkCreateHistoryGovernanceBranchService,
  IBulkCreateHistoryGovernanceBranchServiceToken
} from '../../services/HistoryGovernanceBranch/BulkCreateHistoryGovernanceBranchService';
import {
  type ICreateHistoryGovernanceBranchService,
  ICreateHistoryGovernanceBranchServiceToken
} from '../../services/HistoryGovernanceBranch/CreateHistoryGovernanceBranchService';
import {
  type IUpdateHistoryGovernanceBranchService,
  IUpdateHistoryGovernanceBranchServiceToken
} from '../../services/HistoryGovernanceBranch/UpdateHistoryGovernanceBranchService';
import { HistoryGovernanceBranchService } from '../../services/HistoryGovernanceBranch/historyGovernanceBranch.service';
import { HistoryLegalNameService } from '../../services/HistoryLegalName/historyLegalName.service';
import {
  type IBulkCreateHistoryLicenseService,
  IBulkCreateHistoryLicenseServiceToken
} from '../../services/HistoryLicense/BulkCreateHistoryLicense';
import {
  type IUpdateHistoryLicenseService,
  IUpdateHistoryLicenseServiceToken
} from '../../services/HistoryLicense/UpdateHistoryLicense';
import { HistoryLicenseService } from '../../services/HistoryLicense/historyLicense.service';
import { HistoryManagementService } from '../../services/HistoryManagement/historyManagement.service';
import {
  type ICreateHistoryMunicipalRegistrationService,
  ICreateHistoryMunicipalRegistrationServiceToken
} from '../../services/HistoryMunicipalRegistration/CreateHistoryMunicipalRegistration';
import {
  type ICreateHistoryNireService,
  ICreateHistoryNireServiceToken
} from '../../services/HistoryNire/ICreateHistoryNire.service';
import { HistoryNireAndCompanyTypeService } from '../../services/HistoryNireAndCompanyType/historyNireAndCompanyType.service';
import { HistoryPurposeService } from '../../services/HistoryPurpose/historyPurpose.service';
import { HistoryShareCapitalService } from '../../services/HistoryShareCapital/historyShareCapital.service';
import { HistoryStateRegistrationService } from '../../services/HistoryStateRegistration/historyStateRegistration.service';

@Controller('/corporate/governance')
export class GovernanceController {
  @Inject(HistoryAddressService)
  private readonly historyAddressService: HistoryAddressService;
  @Inject(HistoryCnaesService)
  private readonly historyCnaesService: HistoryCnaesService;
  @Inject(HistoryGovernanceBranchService)
  private readonly historyGovernanceBranchService: HistoryGovernanceBranchService;
  @Inject(HistoryLegalNameService)
  private readonly historyLegalNameService: HistoryLegalNameService;
  @Inject(HistoryLicenseService)
  private readonly historyLicenseService: HistoryLicenseService;
  @Inject(HistoryNireAndCompanyTypeService)
  private readonly historyNireAndCompanyTypeService: HistoryNireAndCompanyTypeService;
  @Inject(HistoryShareCapitalService)
  private readonly historyShareCapitalService: HistoryShareCapitalService;
  @Inject(HistoryStateRegistrationService)
  private readonly historyStateRegistrationService: HistoryStateRegistrationService;
  @Inject(HistoryManagementService)
  private readonly historyManagementService: HistoryManagementService;
  @Inject(HistoryPurposeService)
  private readonly historyPurposeService: HistoryPurposeService;
  @Inject('IUsersRepository')
  private readonly usersRepository: IUsersRepository;

  constructor(
    @Inject('IGovernanceService')
    private readonly governanceService: GovernanceService,

    @Inject(IBulkCreateGovernanceServiceToken)
    private readonly bulkCreateGovernanceService: IBulkCreateGovernanceService,

    @Inject(IUpdateGovernanceServiceToken)
    private readonly updateGovernanceService: IUpdateGovernanceService,

    @Inject(ICreateHistoryGovernanceBranchServiceToken)
    private readonly createHistoryGovernanceBranchService: ICreateHistoryGovernanceBranchService,

    @Inject(IBulkCreateHistoryGovernanceBranchServiceToken)
    private readonly bulkCreateHistoryGovernanceBranchService: IBulkCreateHistoryGovernanceBranchService,

    @Inject(IUpdateHistoryGovernanceBranchServiceToken)
    private readonly updateHistoryGovernanceBranchService: IUpdateHistoryGovernanceBranchService,

    @Inject(IBulkCreateHistoryLicenseServiceToken)
    private readonly bulkCreateHistoryLicenseService: IBulkCreateHistoryLicenseService,

    @Inject(ICreateHistoryNireServiceToken)
    private readonly createHistoryNireService: ICreateHistoryNireService,

    @Inject(ICreateHistoryMunicipalRegistrationServiceToken)
    private readonly createHistoryMunicipalRegistrationService: ICreateHistoryMunicipalRegistrationService,

    @Inject(IUpdateHistoryLicenseServiceToken)
    private readonly updateHistoryLicenseService: IUpdateHistoryLicenseService,

    @Inject(IListAllGovernanceWithStateRegistrationServiceToken)
    private readonly listAllGovernancesWithStateRegistrationService: IListAllGovernanceWithStateRegistrationService,

    @Inject(IFindGovernanceByIdServiceToken)
    private readonly findGovernanceByIdService: IFindGovernanceByIdService
  ) {}

  @Post()
  public async create(@Req() request: Request, @Body() body: CreateGovernance) {
    const { user } = request;

    const governance = await this.governanceService.create({
      cnpj: body.cnpj,
      netOfficeClientId: body['net_office_client_id'],
      governanceParentCnpj: body['governance_parent_cnpj'],
      notificationRecipients: body['notification_recipients'],
      user
    });

    const data = GovernanceFormatter.handleCreate(governance);

    return data;
  }

  @UseInterceptors(FileInterceptor('file'))
  @Post('/bulk-create')
  public async bulkCreate(@Req() request: Request, @UploadedFile() file: Express.Multer.File) {
    const { user } = request;

    return this.bulkCreateGovernanceService.execute({ file, userId: user.idNav });
  }

  @UseInterceptors(FileInterceptor('file'))
  @Post(':category/:governanceId/bulk-create')
  public async bulkCreateByCategory(
    @Req() request: Request,
    @UploadedFile() file: Express.Multer.File
  ) {
    const { user } = request;
    const { category, governanceId } = request.params;

    const governance = await this.governanceService.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    const createdBy = await this.usersRepository.findUserById(user.idNav);

    if (!createdBy) {
      throw new NotFoundException(`User with id = ${user.idNav} not found`);
    }

    switch (category) {
      case ECreateAction.BRANCHES:
        return this.bulkCreateHistoryGovernanceBranchService.execute({
          file,
          createdBy: createdBy.id,
          governanceId: governance.id,
          ownerId: governance.ownerId
        });
      case ECreateAction.LICENSES:
        return this.bulkCreateHistoryLicenseService.execute({
          file,
          createdBy: createdBy.id,
          governanceId: governance.id
        });
      default: {
        throw new NotFoundException(`Category with name = ${category} not found`);
      }
    }
  }

  @Post(':category/:governanceId')
  @UseInterceptors(FileInterceptor('document'))
  public async createByCategory(
    @Req() req: Request,
    @Res() res: Response,
    @UploadedFile() document: Express.Multer.File
  ) {
    const { category, governanceId } = req.params;
    const { user } = req;

    const governance = await this.governanceService.findById(governanceId);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found`);
    }

    const createdBy = await this.usersRepository.findUserById(user.idNav);

    if (!createdBy) {
      throw new NotFoundException(`User with id = ${user.idNav} not found`);
    }

    switch (category) {
      case ECreateAction.SOCIAL_REASON: {
        await this.historyLegalNameService.create({
          document,
          cnpj: governance.cnpj,
          createdBy: createdBy.id,
          governanceId: governance.id,
          legalName: req.body['legal_name'],
          cnpjStatus: req.body['cnpj_status'],
          operatedAt: new Date(req.body['operated_at'])
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.ADDRESS: {
        await this.historyAddressService.create({
          operatedAt: new Date(req.body['operated_at']),
          address: req.body['address'],
          complement: req.body['complement'],
          zipCode: req.body['zip_code'],
          cityId: req.body['city_id'],
          stateId: req.body['state_id'],
          countryId: req.body['country_id'],
          governanceId: governance.id,
          createdBy: createdBy.id,
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.BRANCHES: {
        if (req.body['is_governance']) {
          await this.createHistoryGovernanceBranchService.execute({
            cnpj: req.body['cnpj'],
            createdBy: createdBy.id,
            governanceId: governance.id,
            netOfficeClientId: governance.ownerId
          });
        } else {
          await this.historyGovernanceBranchService.create({
            document: undefined,
            activities: '',
            cnpj: req.body['cnpj'],
            nire: req.body['nire'],
            createdBy: createdBy.id,
            constitutionAt: new Date(),
            cityId: req.body['city_id'],
            governanceId: governance.id,
            zipCode: req.body['zip_code'],
            address: req.body['address'],
            complement: req.body['complement'],
            registrationAt: req.body['operated_at'] ? new Date(req.body['operated_at']) : new Date()
          });
        }

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.CNAE: {
        await this.historyCnaesService.create({
          governanceId: governance.id,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          code: req.body['code'],
          title: req.body['title'],
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.JURIDICAL_NATURE: {
        await this.historyNireAndCompanyTypeService.create({
          governanceId: governance.id,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          companyType: req.body['company_type'],
          nire: req.body['nire'],
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.MANAGEMENT: {
        await this.historyManagementService.create({
          governanceId: governance.id,
          managementId: req.body['management_id'],
          userId: user.idNav,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          name: req.body['name'],
          cnpj: req.body['cnpj'],
          leaveDate: req.body['leave_date'] ? new Date(req.body['leave_date']) : undefined,
          termStartDate: req.body['term_start_date']
            ? new Date(req.body['term_start_date'])
            : undefined,
          termEndDate: req.body['term_end_date'] ? new Date(req.body['term_end_date']) : undefined,
          profile: req.body['profile'],
          document
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.SHARE_CAPITAL: {
        await this.historyShareCapitalService.create({
          governanceId: governance.id,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          type: req.body['type'],
          value: Number(req.body['value']),
          stock: Number(req.body['stock']),
          holdedStock: Number(req.body['holded_stock']),
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.SOCIAL_PURPOSE: {
        await this.historyPurposeService.create({
          governanceId: governance.id,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          purpose: req.body['purpose'],
          purposeAt: new Date(req.body['operated_at']),
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.STATE_REGISTRATION: {
        await this.historyStateRegistrationService.create({
          governanceId: governance.id,
          createdBy: createdBy.id,
          operatedAt: new Date(req.body['operated_at']),
          stateRegistration: String(req.body['state_registration']),
          status: req.body['status'] as StateRegistrationStatus,
          document,
          cnpj: governance.cnpj
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.NIRE: {
        await this.createHistoryNireService.execute({
          document,
          cnpj: governance.cnpj,
          nire: req.body['nire'],
          createdBy: createdBy.id,
          governanceId: governance.id,
          operatedAt: new Date(req.body['operated_at'])
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      case ECreateAction.MUNICIPAL_REGISTRATION: {
        await this.createHistoryMunicipalRegistrationService.execute({
          document,
          governanceId,
          createdBy: createdBy.id,
          status: req.body['status'],
          contact: req.body['contact'],
          counterData: req.body['counter_data'],
          municipalRegistration: String(req.body['municipal_registration']),
          createdAt: req.body['created_at'] ? new Date(req.body['created_at']) : null,
          updatedAt: req.body['updated_at'] ? new Date(req.body['updated_at']) : null
        });

        return res.status(HttpStatus.NO_CONTENT).end();
      }
      default: {
        throw new NotFoundException(`Category with name = ${category} not found`);
      }
    }
  }

  @Put('/:category/:governanceId')
  public async updateByCategory(@Req() request: Request, @Res() response: Response) {
    const { category, governanceId } = request.params;
    const { user } = request;

    const [governance, editedBy] = await Promise.all([
      this.governanceService.findById(governanceId),
      this.usersRepository.findUserById(String(user.idNav))
    ]);

    if (!governance) {
      throw new NotFoundException(`Governance with id = ${governanceId} not found.`);
    }

    if (!editedBy) {
      throw new NotFoundException(`User with id = ${String(user.idNav)} not found`);
    }

    switch (category) {
      case EUpdateAction.SOCIAL_REASON: {
        await this.historyLegalNameService.updateLegalName({
          ...request.body,
          editedBy: editedBy.id
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.CNPJ_STATUS: {
        await this.historyLegalNameService.updateCnpjStatus({
          ...request.body,
          editedBy: editedBy.id
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.ADDRESS: {
        await this.historyAddressService.update({ ...request.body, editedBy: editedBy.id });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.BRANCHES: {
        await this.updateHistoryGovernanceBranchService.execute({
          editedBy: editedBy.id,
          nire: request.body['nire'],
          cityId: request.body['city_id'],
          address: request.body['address'],
          governanceId: request.body['id'],
          zipCode: request.body['zip_code'],
          complement: request.body['complement'],
          operatedAt: request.body['operated_at']
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.CNAE: {
        await this.historyCnaesService.update({ ...request.body, editedBy: editedBy.id });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.JURIDICAL_NATURE: {
        await this.historyNireAndCompanyTypeService.update({
          ...request.body,
          editedBy: editedBy.id
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.MANAGEMENT: {
        await this.historyManagementService.update({ ...request.body, editedBy: editedBy.id });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.SHARE_CAPITAL: {
        await this.historyShareCapitalService.update({ ...request.body, editedBy: editedBy.id });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.SOCIAL_PURPOSE: {
        await this.historyPurposeService.update({ ...request.body, editedBy: editedBy.id });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.STATE_REGISTRATION: {
        await this.historyStateRegistrationService.update({
          ...request.body,
          editedBy: editedBy.id
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      case EUpdateAction.LICENSES: {
        await this.updateHistoryLicenseService.execute({
          documents: [],
          userId: editedBy.idNav,
          id: request.body['id'],
          governanceId: governance.idNav,
          expiredAt: request.body['expired_at'],
          licenseId: request.body['license_id'],
          operatedAt: request.body['operated_at']
        });

        return response.status(HttpStatus.NO_CONTENT).end();
      }
      default: {
        throw new NotFoundException(`Category with name = ${category} not found`);
      }
    }
  }

  @Get()
  public async findAll(
    @Req() req: Request,
    @Query() query: { cnpj?: string; page?: string; per?: string }
  ) {
    const { user } = req;

    const governance = await this.governanceService.list({
      user: user,
      cnpj: query.cnpj,
      page: query.page ? Number.parseInt(query.page, 10) : 1,
      per: query.per ? Number.parseInt(query.per, 10) : 10
    });

    if (user.role === 'VISITOR' || user.role === 'OWNER') {
      return GovernanceFormatter.handleListByVisitorOrOwner(governance, user);
    }

    return GovernanceFormatter.handleList(governance, user);
  }

  @Get(':id/details')
  public async findByIdDetails(@Param('id') id: string) {
    const governance = await this.governanceService.findById(id);

    return GovernanceFormatter.handleUniqueDetails(governance);
  }

  @Get(':id')
  public async findById(@Param('id') id: string) {
    const governance = await this.findGovernanceByIdService.execute({ id });

    return GovernanceFormatter.handleUnique(governance);
  }

  @UseInterceptors(FileInterceptor('file'))
  @Post('documents/history/:idNav')
  public async uploadDocument(
    @UploadedFile() file: Express.Multer.File,
    @Body()
    body: {
      cnpj: string;
      category: string;
    },
    @Param('idNav') idNav: string
  ) {
    const { cnpj, category } = body;

    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (!cnpj) {
      throw new BadRequestException('Cnpj is required');
    }

    switch (category) {
      case EUpdateAction.SOCIAL_REASON: {
        return this.historyLegalNameService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.ADDRESS: {
        return this.historyAddressService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.BRANCHES: {
        return this.historyGovernanceBranchService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.CNAE: {
        return this.historyCnaesService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.LICENSES: {
        return this.historyLicenseService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.JURIDICAL_NATURE: {
        return this.historyNireAndCompanyTypeService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.SHARE_CAPITAL: {
        return this.historyShareCapitalService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.SOCIAL_PURPOSE: {
        return this.historyPurposeService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.MANAGEMENT: {
        return this.historyManagementService.uploadDocument({ idNav, cnpj, file });
      }
      case EUpdateAction.STATE_REGISTRATION: {
        return this.historyStateRegistrationService.uploadDocument({ idNav, cnpj, file });
      }
      default: {
        throw new NotFoundException(`Category with name = ${category} not found`);
      }
    }
  }

  @Get('list/cnpjs')
  public async listGovernancesCnpjs(@Req() req: Request) {
    const { user } = req;

    const cnpjs = await this.governanceService.listCnpj({ userId: user.idNav });

    return cnpjs.map(({ idNav, cnpj }) => ({ id: idNav, cnpj }));
  }

  @Get('list/state-registrations')
  public async listGovernancesWithStateRegistration(
    @Query() query: ListAllGovernancesWithHistoryStateRegistration
  ) {
    const governances = await this.listAllGovernancesWithStateRegistrationService.execute({
      status: query['status'],
      search: query['search'],
      sortBy: query['sort_by'],
      sortOrder: query['sort_order'],
      companyId: query['company_id']
    });

    return GovernanceFormatter.handleListAllWithStateRegistration(governances);
  }

  @Delete(':id')
  public async deleteGovernance(@Param('id') id: string, @Res() res: Response) {
    await this.governanceService.delete(id);

    return res.status(HttpStatus.NO_CONTENT).end();
  }

  @Get('/extract/:id')
  public async getExtract(@Param('id') id: string) {
    const governanceHistories = await this.governanceService.findByIdWitHistory(id);

    return GovernanceFormatter.handleExtract(governanceHistories);
  }

  @Get('/documents/history/:documentId/download')
  public async downloadDocument(
    @Param('documentId') documentId: string,
    @Query() query: { category: string; cnpj: string }
  ) {
    switch (query.category) {
      case EUpdateAction.SOCIAL_REASON: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.ADDRESS: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.BRANCHES: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.CNAE: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.LICENSES: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.JURIDICAL_NATURE: {
        return this.historyNireAndCompanyTypeService.download(documentId, query.cnpj);
      }
      case EUpdateAction.LEGAL_NAMES: {
        return this.historyLegalNameService.download(documentId, query.cnpj);
      }
      case EUpdateAction.SHARE_CAPITAL: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.SOCIAL_PURPOSE: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.MANAGEMENT: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      case EUpdateAction.STATE_REGISTRATION: {
        return this.historyAddressService.download(documentId, query.cnpj);
      }
      default: {
        throw new NotFoundException(`Category with name = ${query.category} not found`);
      }
    }
  }

  @Delete('/documents/history/:documentId/download')
  public async deleteDocument(
    @Param('documentId') documentId: string,
    @Query() query: { category: string; cnpj: string }
  ) {
    switch (query.category) {
      case EUpdateAction.SOCIAL_REASON: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.ADDRESS: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.BRANCHES: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.CNAE: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.LICENSES: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.JURIDICAL_NATURE: {
        return this.historyNireAndCompanyTypeService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.LEGAL_NAMES: {
        return this.historyLegalNameService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.SHARE_CAPITAL: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.SOCIAL_PURPOSE: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.MANAGEMENT: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      case EUpdateAction.STATE_REGISTRATION: {
        return this.historyAddressService.delete(documentId, query.cnpj);
      }
      default: {
        throw new NotFoundException(`Category with name = ${query.category} not found`);
      }
    }
  }

  @Put(':governanceId')
  public async update(@Req() request: Request, @Body() body: UpdateGovernance) {
    const { user } = request;
    const { governanceId } = request.params;

    const governance = await this.updateGovernanceService.execute({
      governanceId,
      userId: user.idNav,
      isActive: body['is_active'],
      netOfficeClientId: body['net_office_client_id'],
      notificationRecipients: body['notification_recipients'],
      isActiveStateRegistration: body['is_active_state_registration'],
      isActiveMunicipalRegistration: body['is_active_municipal_registration']
    });

    const data = GovernanceFormatter.handleCreate(governance);

    return data;
  }
}
