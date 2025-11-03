import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type IProtocolsService, IProtocolsServiceToken } from '../services';

@ApiTags('Protocolos')
@Controller('protocols')
export class ProtocolsController {
  constructor(
    @Inject(IProtocolsServiceToken)
    private readonly protocolsService: IProtocolsService
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  public async findAll(@Req() req: Request) {
    const protocols = await this.protocolsService.findAll({
      user: req.user,
      page: Number(req.query.page) || 1,
      per: Number(req.query.per) || 15,
      protocolIds: req.query.protocolIds as any
    });

    return protocols.map((item) => ({
      id: item.idNav,
      code: item.code,
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));
  }
}
