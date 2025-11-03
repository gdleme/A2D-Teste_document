import { FliptApiClient } from '@flipt-io/flipt';
import { type MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserTypes } from 'database';
import { LogModule } from 'log';
import { MailModule } from 'mail';
import { NetOfficeCustomModule } from 'netoffice_custom';
import { StorageModule } from 'storage';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AddressesModule } from './modules/addresses/addresses.module';
import { AuthModule } from './modules/auth/auth.module';
import { AuthMiddleware } from './modules/auth/http/middlewares/auth.middleware';
import { FliptMiddleware } from './modules/auth/http/middlewares/flipt.middleware';
import { UserTypesMiddleware } from './modules/auth/http/middlewares/userTypes.middleware';
import { BannerModule } from './modules/banners/banner.module';
import { CompanyModule } from './modules/companies/company.module';
import { ContactModule } from './modules/contact/contact.module';
import { GovernanceModule } from './modules/corporate/governance/governance.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { DocumentModule } from './modules/documents/document.module';
import { HealthModule } from './modules/health/health.module';
import { HubspotWebhookModule } from './modules/hubspotWebhook/hubspotWebhook.module';
import { InstitutionModule } from './modules/institutions/institution.module';
import { KitModule } from './modules/kits/kit.module';
import { LicenseModule } from './modules/licenses/license.module';
import { NetOfficeWebhookModule } from './modules/netofficeWebhook/netoffice-webhook.module';
import { NetSuiteWebhookModule } from './modules/netsuiteWebhook/netsuite-webhook.module';
import { NotificationsModule } from './modules/notifications';
import { OrderModule } from './modules/orders/order.module';
import { PaymentMethodsModule } from './modules/paymentMethods/payment-methods.module';
import { PriceTableModule } from './modules/priceTable/priceTable.module';
import { ProjectModule } from './modules/projects/project.module';
import { ProtocolsModule } from './modules/protocols/protocols.module';
import { ReportsAccessModule } from './modules/reports-access/reports-access.module';
import { ReportsModule } from './modules/reports/reports.module';
import { ScopeModule } from './modules/scopes/scope.module';
import { SendEmailModule } from './modules/sendEmail/sendEmail.module';
import { SerProModule } from './modules/serPro/serpro.module';
import { SquadsModule } from './modules/squads/squads.module';
import { TaskModule } from './modules/tasks/task.module';
import { UsersRepository } from './modules/users/repositories/UsersRepository/implementations/Users.repository';
import { UserModule } from './modules/users/user.module';
import { JwtAuthModule } from './shared/jwt/jwtAuth.module';
import { PrismaService } from './shared/prisma/prisma.service';
import { XlsxModule } from './shared/xlsx/xlsx.module';

@Module({
  imports: [
    HealthModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    SerProModule,
    MailModule,
    NetOfficeCustomModule,
    StorageModule,
    CompanyModule,
    DocumentModule,
    ScopeModule,
    ProjectModule,
    TaskModule,
    KitModule,
    XlsxModule,
    UserModule,
    BannerModule,
    GovernanceModule,
    JwtAuthModule,
    AuthModule,
    ContactModule,
    DashboardModule,
    SendEmailModule,
    PriceTableModule,
    AddressesModule,
    NotificationsModule,
    OrderModule,
    LogModule,
    ReportsAccessModule,
    InstitutionModule,
    LicenseModule,
    HubspotWebhookModule,
    NetOfficeWebhookModule,
    NetSuiteWebhookModule,
    SquadsModule,
    PaymentMethodsModule,
    ProtocolsModule,
    ReportsModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(
      { path: '/users', method: RequestMethod.ALL },
      { path: '/users/generate-csv', method: RequestMethod.GET },
      { path: '/users/bulk-create', method: RequestMethod.POST },
      { path: '/users/:id', method: RequestMethod.ALL },
      { path: '/documents/:param', method: RequestMethod.ALL },
      { path: '/companies/departments', method: RequestMethod.ALL },
      { path: '/banners', method: RequestMethod.ALL },
      { path: '/banners/:id', method: RequestMethod.ALL },
      { path: '/companies/departments/:id', method: RequestMethod.ALL },
      { path: '/projects', method: RequestMethod.ALL },
      { path: '/projects/:id', method: RequestMethod.ALL },
      { path: '/companies', method: RequestMethod.ALL },
      { path: '/contact', method: RequestMethod.POST },
      { path: '/dashboard/a2', method: RequestMethod.GET },
      { path: '/search', method: RequestMethod.GET },
      { path: '/scopes', method: RequestMethod.GET },
      { path: '/price-table/bulk-create', method: RequestMethod.POST },
      { path: '/services', method: RequestMethod.ALL },
      { path: '/services/other/items', method: RequestMethod.POST },
      { path: '/services/:id/items', method: RequestMethod.ALL },
      { path: '/countries', method: RequestMethod.GET },
      { path: '/countries/:id/states', method: RequestMethod.GET },
      { path: '/states/:id/cities', method: RequestMethod.GET },
      { path: '/send-email', method: RequestMethod.POST },
      { path: '/price-table', method: RequestMethod.GET },
      { path: '/dashboard/customer', method: RequestMethod.GET },
      { path: '/price-table/:id', method: RequestMethod.ALL },
      { path: '/corporate/governance/history', method: RequestMethod.ALL },
      { path: '/corporate/governance/extract/:id', method: RequestMethod.ALL },
      { path: '/corporate/governance', method: RequestMethod.ALL },
      { path: '/corporate/governance/:governanceId', method: RequestMethod.ALL },
      { path: '/corporate/governance/documents/history/:idNav', method: RequestMethod.POST },
      { path: '/corporate/governance/bulk-create', method: RequestMethod.ALL },
      { path: '/corporate/governance/list/cnpjs', method: RequestMethod.ALL },
      { path: '/corporate/governance/:category/:governanceId', method: RequestMethod.ALL },
      {
        path: '/corporate/governance/:category/:governanceId/bulk-create',
        method: RequestMethod.ALL
      },
      {
        path: '/corporate/governance/history/licenses/:governanceId',
        method: RequestMethod.POST
      },
      {
        path: '/corporate/governance/history/licenses/:governanceId/:id',
        method: RequestMethod.PUT
      },
      { path: '/corporate/governance/history/branches/:governanceId', method: RequestMethod.GET },
      {
        path: '/corporate/governance/history/state-registrations/:governanceId',
        method: RequestMethod.ALL
      },
      {
        path: '/corporate/governance/history/state-registrations/:governanceId/revalidate',
        method: RequestMethod.PATCH
      },
      { path: '/cities', method: RequestMethod.GET },
      { path: '/notifications', method: RequestMethod.ALL },
      { path: '/auth/disconnect', method: RequestMethod.POST },
      { path: '/price-table/:id/download', method: RequestMethod.GET },
      { path: '/cities/test', method: RequestMethod.GET },
      { path: '/reports/access', method: RequestMethod.GET },
      { path: '/licenses', method: RequestMethod.ALL },
      { path: '/licenses/:licenseId', method: RequestMethod.ALL },
      { path: '/licenses/bulk-create', method: RequestMethod.POST },
      { path: '/institutions', method: RequestMethod.ALL }
    );

    const userTypeMiddlewareForA2 = new UserTypesMiddleware();
    consumer.apply(userTypeMiddlewareForA2.use([UserTypes.A2])).forRoutes(
      { path: '/dashboard/a2', method: RequestMethod.GET },
      { path: '/price-table/bulk-create', method: RequestMethod.POST },
      { path: '/price-table', method: RequestMethod.GET },
      { path: '/price-table/:id', method: RequestMethod.ALL },
      { path: '/price-table/:id/download', method: RequestMethod.GET },
      { path: '/licenses', method: RequestMethod.ALL },
      { path: '/licenses/:licenseId', method: RequestMethod.ALL },
      { path: '/licenses/bulk-create', method: RequestMethod.POST },
      { path: '/institutions', method: RequestMethod.GET },
      {
        path: '/corporate/governance/:category/:governanceId/bulk-create',
        method: RequestMethod.ALL
      }
    );

    const fliptClient = new FliptApiClient({
      environment: process.env.FLIPT_URL
    });
    const usersRepository = new UsersRepository(new PrismaService());
    const fliptMiddlewareForAdmin = new FliptMiddleware(fliptClient, usersRepository);

    consumer
      // .apply(fliptMiddlewareForAdmin.use('governance'))
      .apply(AuthMiddleware)
      .forRoutes(
        { path: '/corporate/governance', method: RequestMethod.ALL },
        { path: '/corporate/governance/:governanceId', method: RequestMethod.PUT }
      );

    consumer
      // .apply(fliptMiddlewareForAdmin.use('new-order'))
      .apply(AuthMiddleware)
      .forRoutes(
        { path: '/kits', method: RequestMethod.ALL },
        { path: '/kits/other/items', method: RequestMethod.POST },
        { path: '/kits/:id/items', method: RequestMethod.ALL }
      );
  }
}
