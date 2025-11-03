import { Controller, Get, Inject } from '@nestjs/common';
import { HealthCheck, HealthCheckService, HttpHealthIndicator } from '@nestjs/terminus';
@Controller('_healthcheck')
export class HealthController {
  constructor(
    @Inject(HealthCheckService)
    private health: HealthCheckService,
    @Inject(HttpHealthIndicator)
    private http: HttpHealthIndicator
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([() => this.http.pingCheck('app', 'https://google.com')]);
  }
}
