import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type IScopesService, IScopesServiceToken } from '../services';

@Controller('scopes')
@ApiTags('Pacotes de Serviços')
export class ScopesController {
  constructor(
    @Inject(IScopesServiceToken)
    private readonly scopeService: IScopesService
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  public async findAll(@Req() req: Request) {
    const params = req.query;

    const scopes = await this.scopeService.findAll({
      user: req.user,
      page: Number(params.page) || 1,
      per: Number(params.per) || 15,
      scopeIds: params.scopeIds as any
    });

    return scopes.map((scope) => ({
      id: scope.idNav,
      title: scope.title,
      created_at: scope.createdAt,
      updated_at: scope.updatedAt
    }));
  }
}
