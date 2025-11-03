import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res
} from '@nestjs/common';
import type { Request, Response } from 'express';

import type { IListCompanyDepartmentDTO } from '../../dtos';
import { CompanyDepartmentFormatter } from '../../helpers/companyDepartment.formatter';
import { CompanyDepartmentsFormatter } from '../../helpers/companyDepartments.formatter';
import {
  type ICreateCompanyDepartmentService,
  ICreateCompanyDepartmentServiceToken
} from '../../services/CompanyDepartmentService/CreateCompanyDepartment';
import {
  type IUpdateCompanyDepartmentService,
  IUpdateCompanyDepartmentServiceToken
} from '../../services/CompanyDepartmentService/UpdateCompanyDepartment';
import { CompanyDepartmentService } from '../../services/CompanyDepartmentService/companyDepartment.service';
import type {
  CreateCompanyDepartmentValidator,
  IdParamCompanyDepartmentValidator,
  UpdateCompanyDepartmentValidator
} from '../../validators/companyDepartment.validator';

@Controller('companies/departments')
export class CompanyDepartmentController {
  constructor(
    @Inject(CompanyDepartmentService)
    private readonly companyDepartmentService: CompanyDepartmentService,
    @Inject(CompanyDepartmentFormatter)
    private readonly companyDepartmentFormatter: CompanyDepartmentFormatter,
    @Inject(CompanyDepartmentsFormatter)
    private readonly companyDepartmentsFormatter: CompanyDepartmentsFormatter,
    @Inject(ICreateCompanyDepartmentServiceToken)
    private readonly createCompanyDepartment: ICreateCompanyDepartmentService,
    @Inject(IUpdateCompanyDepartmentServiceToken)
    private readonly updateCompanyDepartment: IUpdateCompanyDepartmentService
  ) {}

  @Post()
  public async create(@Body() body: CreateCompanyDepartmentValidator, @Req() req: Request) {
    const companyDepartments = await this.createCompanyDepartment.execute({
      titles: body.titles,
      userIds: body.userIds,
      userId: req.user.idNav,
      companyId: req.body.companyId
    });

    return this.companyDepartmentFormatter.handleList(companyDepartments);
  }

  @Get(':id')
  public async findOne(@Param() { id }: IdParamCompanyDepartmentValidator) {
    const companyDepartment = await this.companyDepartmentService.findOne(id);

    return this.companyDepartmentFormatter.handle(companyDepartment);
  }

  @Put(':id')
  public async update(
    @Param() params: IdParamCompanyDepartmentValidator,
    @Body() body: UpdateCompanyDepartmentValidator
  ) {
    const companyDepartment = await this.updateCompanyDepartment.execute({
      id: params.id,
      title: body.title,
      userIds: body.userIds,
      description: body.description
    });

    return this.companyDepartmentFormatter.handle(companyDepartment);
  }

  @Get()
  public async findAll(@Query() query: IListCompanyDepartmentDTO) {
    const companyDepartments = await this.companyDepartmentService.findAll(query);

    return this.companyDepartmentsFormatter.handle(companyDepartments);
  }

  @Delete(':id')
  public async remove(@Param() params: IdParamCompanyDepartmentValidator, @Res() res: Response) {
    await this.companyDepartmentService.delete(params.id);

    res.status(HttpStatus.NO_CONTENT).send();
  }
}
