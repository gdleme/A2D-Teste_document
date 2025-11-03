import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { type ISquadsService, ISquadsServiceToken } from '../services';

@ApiTags('Squads')
@Controller('squads')
export class SquadsController {
  constructor(
    @Inject(ISquadsServiceToken)
    private readonly squadsService: ISquadsService
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  public async findAll(@Req() req: Request) {
    const squads = await this.squadsService.findAll({
      user: req.user,
      squadIds: (req.query.squadIds || []) as [string],
      per: req.query.per ? Number(req.query.per) : 15,
      page: req.query.page ? Number(req.query.page) : 1
    });

    return squads.map((squad) => ({
      id: squad.idNav,
      name: squad.name,
      leader: squad.leader,
      created_at: squad.createdAt,
      updated_at: squad.updatedAt
    }));
  }
}
