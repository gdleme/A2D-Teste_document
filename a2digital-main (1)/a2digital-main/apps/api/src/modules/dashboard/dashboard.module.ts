import { Module } from '@nestjs/common';
import { CompanyModule } from '../companies/company.module';
import { GovernanceModule } from '../corporate/governance/governance.module';
import { ProjectModule } from '../projects/project.module';
import { TaskModule } from '../tasks/task.module';
import { UserModule } from '../users/user.module';
import { DashboardCustomerFormatter } from './helpers/DashboardCustomerFormatter';
import { DashboardController } from './http/dashboard.controller';
import { DashboardService } from './services/dashboard.service';
@Module({
  imports: [UserModule, ProjectModule, TaskModule, CompanyModule, GovernanceModule],
  controllers: [DashboardController],
  providers: [DashboardService, DashboardCustomerFormatter]
})
export class DashboardModule {}
