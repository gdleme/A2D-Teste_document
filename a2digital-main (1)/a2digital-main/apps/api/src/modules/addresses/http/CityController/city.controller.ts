import { Controller, Get, Inject } from '@nestjs/common';
import { CityFormatter } from '../../helpers';
import { CityService } from '../../services';

@Controller('/cities')
export class CityController {
  constructor(
    @Inject(CityService)
    private readonly cityService: CityService,
    @Inject(CityFormatter)
    private readonly cityFormatter: CityFormatter
  ) {}

  @Get()
  async findAll() {
    const cities = await this.cityService.findAll();

    return this.cityFormatter.handleListNames(cities);
  }
}
