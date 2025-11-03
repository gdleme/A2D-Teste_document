import { Controller, Get, Inject, Query } from '@nestjs/common';
import {
  type IFindAllInstitutionsService,
  IFindAllInstitutionsServiceToken
} from '../../services/FindAllInstitutionsService';
import { InstitutionFormatter } from '../formatters/Institution.formatter';
import type { FindAllInstitutionValidator } from '../validators/Institution.validator';

@Controller('institutions')
export class InstitutionsController {
  constructor(
    @Inject(IFindAllInstitutionsServiceToken)
    private readonly findAllInstitutionsService: IFindAllInstitutionsService,

    @Inject(InstitutionFormatter)
    private readonly institutionFormatter: InstitutionFormatter
  ) {}

  @Get()
  public async findAll(@Query() query: FindAllInstitutionValidator) {
    const { page = 1, per = 15, title } = query;

    const { institutions, count } = await this.findAllInstitutionsService.execute({
      page: Number(page),
      per: Number(per),
      title
    });

    const formattedInstitutions = await this.institutionFormatter.handleList(institutions);

    return { data: formattedInstitutions, count };
  }
}
