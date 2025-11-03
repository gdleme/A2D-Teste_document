import { Controller, Get, Inject, Param } from '@nestjs/common';
import { CountryFormatter } from '../../helpers/CountryFormatter/country.formatter';
import { CountryService } from '../../services/CountryService/country.service';

@Controller('/countries')
export class CountryController {
  constructor(
    @Inject(CountryService)
    private readonly countryService: CountryService,
    @Inject(CountryFormatter)
    private readonly countryFormatter: CountryFormatter
  ) {}

  @Get()
  async findAll() {
    const countries = await this.countryService.findAll();

    return this.countryFormatter.handleListNames(countries);
  }

  @Get(':id/states')
  async findByCountryId(@Param('id') countryId: string) {
    const country = await this.countryService.findByCountryId(countryId);

    return this.countryFormatter.handleListStatesNames(country);
  }
}
