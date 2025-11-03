import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CompanyFormatter } from 'src/modules/companies/helpers/CompanyFormatter/company.formatter';
import { CompanyService } from 'src/modules/companies/services';
// biome-ignore lint/style/useImportType: <explanation>
import { IUpdateCompanyDTO } from '../../dtos';
// biome-ignore lint/style/useImportType: <explanation>
import { CompanyShareProjectValidator } from '../../validators/companyDepartment.validator';

@Controller('/companies')
export class CompanyController {
  constructor(
    @Inject(CompanyService)
    private readonly companyService: CompanyService,
    @Inject(CompanyFormatter)
    private readonly companyFormatter: CompanyFormatter
  ) {}

  @Get()
  async findAll(@Query('term') term: string, @Req() req: Request) {
    const query = req.query as any;

    const companies = !term
      ? await this.companyService.findAll({ companyIds: query.companyIds || [], user: req.user })
      : await this.companyService.findByTerm(term);

    return this.companyFormatter.handleListNames(companies);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateCompanyDto: IUpdateCompanyDTO) {
    const updatedCompany = await this.companyService.update(id, updateCompanyDto);

    return this.companyFormatter.handle(updatedCompany);
  }

  @Get('/projects')
  @UseGuards(AuthGuard)
  async getCompaniesWithProjects(@Req() req: Request) {
    const { companies, totalCompanies, totalProjects } =
      await this.companyService.getCompaniesWithProjects({
        userId: req.user.idNav,
        cities: req.query.cities,
        status: req.query.status,
        states: req.query.states,
        taskIds: req.query.taskIds,
        scopeIds: req.query.scopeIds,
        squadIds: req.query.squadIds,
        companyId: req.query.companyId,
        projectEndAt: req.query.projectEndAt,
        projectIds: req.query.projectIds,
        companyIds: req.query.companyIds,
        protocolIds: req.query.protocolIds,
        projectStartAt: req.query.projectStartAt,
        paymentMethodIds: req.query.paymentMethodIds,
        per: req.query.per ? Number(req.query.per) : 15,
        page: req.query.page ? Number(req.query.page) : 1,
        order: {
          direction: req.query.direction || 'desc',
          field: req.query.field || 'tasks.updated_at'
        }
      });

    const formatter = this.companyFormatter.formatListWithProjects({
      companies
    });

    return {
      companies_with_projects: formatter,
      total_companies: totalCompanies,
      total_projects: totalProjects
    };
  }

  @Post('/projects/share')
  @UseGuards(AuthGuard)
  public async shareCompanyProjects(
    @Body() body: CompanyShareProjectValidator,
    @Req() req: Request
  ) {
    await this.companyService.shareCompanyProjects({ ...body, user: req.user });

    return { message: 'Project shared successfully!' };
  }
}
