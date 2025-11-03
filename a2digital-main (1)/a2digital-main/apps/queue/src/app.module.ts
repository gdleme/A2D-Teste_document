import { ExpressAdapter } from '@bull-board/express';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DevtoolsModule } from '@nestjs/devtools-integration';
import { MailModule } from 'mail';
import { NetOfficeCustomModule } from 'netoffice_custom';

import { BasicAuthMiddleware } from './basic-auth.middleware';
import { AddressesModule } from './modules/addresses/addresses.module';
import { BillingsModule } from './modules/billings/billings.module';
import { CompanyModule } from './modules/companies/company.module';
import { GovernanceModule } from './modules/governance';
import { HubspotModule } from './modules/hubspot';
import { InstitutionModule } from './modules/institutions/institution.module';
import { LeadsModule } from './modules/leads';
import { NetOfficeModule } from './modules/netOffice/netoffice.module';
import { NotificationsModule } from './modules/notifications';
import { OrderModule } from './modules/orders/order.module';
import { PaymentMethodsModule } from './modules/paymentMethods/payment-methods.module';
import { PriceTableModule } from './modules/priceTable';
import { ProjectModule } from './modules/projects/project.module';
import { ProtocolsModule } from './modules/protocols/protocols.module';
import { ReportsModule } from './modules/reports/reports.module';
import { ScopeModule } from './modules/scopes/scope.module';
import { ServiceModule } from './modules/services/service.module';
import { SquadsModule } from './modules/squads/squads.module';
import { TaskModule } from './modules/tasks/task.module';
import { UserModule } from './modules/users/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST,
        port: Number.parseInt(process.env.REDIS_PORT),
        username: process.env.REDIS_USERNAME,
        password: process.env.REDIS_PASSWORD
      },
      defaultJobOptions: {
        removeOnComplete: {
          age: 60 * 60 * 1, // seconds * minutes * hours * days
          count: 10
        }
      }
    }),
    BullBoardModule.forRoot({
      route: '/',
      adapter: ExpressAdapter,
      middleware: BasicAuthMiddleware
    }),
    CompanyModule,
    UserModule,
    ProjectModule,
    ScopeModule,
    InstitutionModule,
    TaskModule,
    NetOfficeModule,
    NotificationsModule,
    MailModule,
    PriceTableModule,
    OrderModule,
    AddressesModule,
    ServiceModule,
    NetOfficeCustomModule,
    LeadsModule,
    GovernanceModule,
    HubspotModule,
    ReportsModule,
    DevtoolsModule.register({
      http: process.env.NODE_ENV !== 'production'
    }),
    SquadsModule,
    PaymentMethodsModule,
    ProtocolsModule,
    BillingsModule
  ]
})
export class AppModule {}
