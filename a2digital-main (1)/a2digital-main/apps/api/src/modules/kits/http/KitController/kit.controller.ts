import { Body, Controller, Get, Inject, Param, Post, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { OrderFormatter } from 'src/modules/orders/helpers/OrderFormatter/order.formatter';
import type { ICreateOtherKitDTO, ITotalValuesKitPricesDTO } from '../../dtos';
import { KitFormatter } from '../../helpers';
import { KitService } from '../../services';
import type { KitValidator } from '../../validators/kit.validator';

@Controller('/kits')
export class KitController {
  constructor(
    @Inject(KitService)
    private readonly kitService: KitService,
    @Inject(KitFormatter)
    private readonly kitFormatter: KitFormatter,
    @Inject(OrderFormatter)
    private readonly orderFormatter: OrderFormatter
  ) {}

  @Get()
  async findAll() {
    const kits = await this.kitService.findAll();

    return this.kitFormatter.handleListNames(kits);
  }

  @Get(':cityId')
  async findByCityId(@Param('cityId') cityId: string) {
    const kits = await this.kitService.findByCityId(cityId);

    return this.kitFormatter.handleListNames(kits);
  }

  @Get(':id/items')
  async findByKitId(
    @Param('id') kitId: string,
    @Req() req: Request,
    @Query() { cityId }: KitValidator
  ) {
    const { idNav: userId } = req.user;

    const kit = await this.kitService.findByKitId(kitId, userId, cityId);

    return this.kitFormatter.handleListServiceItemsNames(kit);
  }

  @Post('other/items')
  async createOtherKit(@Req() req: Request, @Body() data: ICreateOtherKitDTO) {
    const { idNav: userId } = req.user;

    return this.kitService.createOtherKitNetOffice(userId, data);
  }

  @Post(':id/items')
  async createKit(
    @Param('id') kitId: string,
    @Req() req: Request,
    @Body() data: ITotalValuesKitPricesDTO
  ) {
    const { idNav: userId } = req.user;

    const createKit = await this.kitService.createKitNetOffice(userId, kitId, data);

    return this.orderFormatter.handleOrder(createKit);
  }
}
