import { NetOfficeModule as NetOfficeServiceModule } from '@a2digital/netoffice';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullModule, InjectQueue } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MailModule } from 'mail';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { NetOfficeAPI } from 'src/shared/providers';
import { StorageModule } from 'storage';

import { BillingsModule } from '../billings/billings.module';
import { CompanyModule } from '../companies/company.module';
import { HubspotModule } from '../hubspot';
import { InstitutionModule } from '../institutions/institution.module';
import { PaymentMethodsModule } from '../paymentMethods/payment-methods.module';
import { PendencyModule } from '../pendencies/pendency.module';
import { ProjectModule } from '../projects/project.module';
import { ProtocolsModule } from '../protocols/protocols.module';
import { RequirementModule } from '../requirements/requirement.module';
import { ScopeModule } from '../scopes/scope.module';
import { SquadsModule } from '../squads/squads.module';
import { TaskModule } from '../tasks/task.module';
import { UsersRepository } from '../users/repositories/UsersRepository/implementations/Users.repository';
import { UserModule } from '../users/user.module';
import { NetOfficeConnectorController } from './http/netOfficeConnector.controller';
import {
  CompanyNetOfficeJob,
  PendencyNetOfficeJob,
  ProjectNetOfficeJob,
  ScopeNetOfficeJob,
  TicketNetOfficeJob
} from './jobs';
import {
  CompanyNetOfficeConnectorProcessor,
  CreateCompanyNetOfficeProcessor,
  CreateInstitutionNetOfficeProcessor,
  CreatePendencyNetOfficeProcessor,
  CreateProjectNetOfficeProcessor,
  CreateScopeNetOfficeProcessor,
  CreateTicketNetOfficeProcessor,
  PendencyNetOfficeConnectorProcessor,
  ProjectNetOfficeConnectorProcessor,
  ScopeNetOfficeConnectorProcessor,
  TicketNetOfficeConnectorProcessor,
  UpdateCompanyNetOfficeProcessor,
  UpdatePendencyNetOfficeProcessor,
  UpdateProjectNetOfficeProcessor,
  UpdateScopeNetOfficeProcessor,
  UpdateTicketNetOfficeProcessor
} from './processors';
import {
  CheckPendingNetOfficeIntegrationsProcessor,
  CheckPendingNetOfficeIntegrationsProcessorQueueName
} from './processors/CheckPendingNetOfficeIntegrationsProcessor/CheckPendingNetOfficeIntegrations.processor';
import {
  CreateBillingNetOfficeProcessor,
  CreateBillingNetOfficeProcessorQueueName
} from './processors/CreateBillingNetOffice/CreateBillingNetOffice.processor';
import {
  ProcessNetOfficeIntegrationProcessor,
  ProcessNetOfficeIntegrationProcessorQueueName
} from './processors/ProcessNetOfficeIntegration/ProcessNetOfficeIntegration.processor';
import {
  CreateServiceLoteNetOfficeProcessor,
  CreateServiceLoteNetOfficeProcessorQueueName
} from './processors/ServiceLoteCreateNetOffice/ServiceLoteCreateNetOffice.processor';
import {
  UpdateBillingNetOfficeProcessor,
  UpdateBillingNetOfficeProcessorQueueName
} from './processors/UpdateBillingNetOffice/UpdateBillingNetOffice.processor';
import {
  CompanyNetOfficeService,
  InstitutionNetOfficeService,
  PendencyNetOfficeService,
  ProjectNetOfficeService,
  RequirementNetOfficeService,
  ScopeNetOfficeService,
  TicketNetOfficeService
} from './services';
import {
  BillingNetOfficeService,
  IBillingNetOfficeServiceToken
} from './services/BillingNetOfficeService';
import {
  INetOfficeIntegrationServiceToken,
  NetOfficeIntegrationService
} from './services/NetOfficeIntegrationService';
import {
  IServiceLoteNetOfficeServiceToken,
  ServiceLoteNetOfficeService
} from './services/ServiceLoteNetOfficeService';
import {
  INetOfficeIntegrationsRepositoryToken,
  PostgresNetOfficeIntegrationsRepository
} from './storage/repositories';

import type { Queue } from 'bullmq';
const CompanyNetOfficeQueueName = 'CompanyNetOfficeConnector';
const CreateCompanyNetOfficeQueueName = 'CreateCompanyNetOffice';
const UpdateCompanyNetOfficeQueueName = 'UpdateCompanyNetOffice';
const ProjectNetOfficeQueueName = 'ProjectNetOfficeConnector';
const CreateProjectNetOfficeQueueName = 'CreateProjectNetOffice';
const UpdateProjectNetOfficeQueueName = 'UpdateProjectNetOffice';
const ScopeNetOfficeQueueName = 'ScopeNetOfficeConnector';
const CreateScopeNetOfficeQueueName = 'CreateScopeNetOffice';
const UpdateScopeNetOfficeQueueName = 'UpdateScopeNetOffice';
const TicketNetOfficeQueueName = 'TicketNetOfficeConnector';
const CreateTicketNetOfficeQueueName = 'CreateTicketNetOffice';
const UpdateTicketNetOfficeQueueName = 'UpdateTicketNetOffice';
const CreateInstitutionNetOfficeQueueName = 'CreateInstitutionNetOffice';
const PendencyNetOfficeQueueName = 'PendencyNetOfficeConnector';
const CreatePendencyNetOfficeQueueName = 'CreatePendencyNetOffice';
const UpdatePendencyNetOfficeQueueName = 'UpdatePendencyNetOffice';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST,
          port: Number.parseInt(process.env.REDIS_PORT),
          username: process.env.REDIS_USERNAME,
          password: process.env.REDIS_PASSWORD
        }
      }
    ]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
    BullModule.registerQueue({
      name: CompanyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreateCompanyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: UpdateCompanyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: ProjectNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreateProjectNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: UpdateProjectNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: ScopeNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreateScopeNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: UpdateScopeNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: TicketNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreateTicketNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: UpdateTicketNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreateInstitutionNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: PendencyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: UpdatePendencyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CreatePendencyNetOfficeQueueName
    }),
    BullModule.registerQueue({
      name: CheckPendingNetOfficeIntegrationsProcessorQueueName
    }),
    BullModule.registerQueue({
      name: ProcessNetOfficeIntegrationProcessorQueueName
    }),
    BullModule.registerQueue({
      name: CreateServiceLoteNetOfficeProcessorQueueName
    }),
    BullModule.registerQueue({
      name: CreateBillingNetOfficeProcessorQueueName
    }),
    BullModule.registerQueue({
      name: UpdateBillingNetOfficeProcessorQueueName
    }),
    BullBoardModule.forFeature({
      name: CompanyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateCompanyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdateCompanyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: ProjectNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateProjectNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdateProjectNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: ScopeNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateScopeNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdateScopeNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: TicketNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateTicketNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdateTicketNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateInstitutionNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: PendencyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreatePendencyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdatePendencyNetOfficeQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CheckPendingNetOfficeIntegrationsProcessorQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: ProcessNetOfficeIntegrationProcessorQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateServiceLoteNetOfficeProcessorQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: CreateBillingNetOfficeProcessorQueueName,
      adapter: BullMQAdapter
    }),
    BullBoardModule.forFeature({
      name: UpdateBillingNetOfficeProcessorQueueName,
      adapter: BullMQAdapter
    }),

    CompanyModule,
    ProjectModule,
    InstitutionModule,
    ScopeModule,
    TaskModule,
    RequirementModule,
    PendencyModule,
    NetOfficeServiceModule,
    SquadsModule,
    PaymentMethodsModule,
    ProtocolsModule,
    HubspotModule,
    UserModule,
    StorageModule,
    MailModule,
    BillingsModule
  ],
  controllers: [NetOfficeConnectorController],
  providers: [
    {
      provide: 'IApiProvider',
      useClass: NetOfficeAPI
    },
    CompanyNetOfficeService,
    CompanyNetOfficeConnectorProcessor,
    CreateCompanyNetOfficeProcessor,
    UpdateCompanyNetOfficeProcessor,
    ProjectNetOfficeService,
    ProjectNetOfficeConnectorProcessor,
    CreateProjectNetOfficeProcessor,
    UpdateProjectNetOfficeProcessor,
    ScopeNetOfficeService,
    ScopeNetOfficeConnectorProcessor,
    CreateScopeNetOfficeProcessor,
    UpdateScopeNetOfficeProcessor,
    TicketNetOfficeService,
    TicketNetOfficeConnectorProcessor,
    CreateTicketNetOfficeProcessor,
    UpdateTicketNetOfficeProcessor,
    InstitutionNetOfficeService,
    CreateInstitutionNetOfficeProcessor,
    CompanyNetOfficeJob,
    ProjectNetOfficeJob,
    ScopeNetOfficeJob,
    TicketNetOfficeJob,
    RequirementNetOfficeService,
    PendencyNetOfficeService,
    PendencyNetOfficeConnectorProcessor,
    CreatePendencyNetOfficeProcessor,
    UpdatePendencyNetOfficeProcessor,
    PendencyNetOfficeJob,
    CheckPendingNetOfficeIntegrationsProcessor,
    ProcessNetOfficeIntegrationProcessor,
    CreateServiceLoteNetOfficeProcessor,
    CreateBillingNetOfficeProcessor,
    UpdateBillingNetOfficeProcessor,
    {
      provide: 'IUsersRepository',
      useClass: UsersRepository
    },
    PrismaService,
    {
      provide: INetOfficeIntegrationServiceToken,
      useClass: NetOfficeIntegrationService
    },
    {
      provide: INetOfficeIntegrationsRepositoryToken,
      useClass: PostgresNetOfficeIntegrationsRepository
    },
    {
      provide: IServiceLoteNetOfficeServiceToken,
      useClass: ServiceLoteNetOfficeService
    },
    {
      provide: IBillingNetOfficeServiceToken,
      useClass: BillingNetOfficeService
    }
  ],
  exports: []
})
export class NetOfficeModule {
  constructor(
    @InjectQueue(CompanyNetOfficeQueueName)
    private readonly CompanyNetOfficeQueue: Queue,
    @InjectQueue(ProjectNetOfficeQueueName)
    private readonly ProjectNetOfficeQueue: Queue,
    @InjectQueue(ScopeNetOfficeQueueName)
    private readonly ScopeNetOfficeQueue: Queue,
    @InjectQueue(TicketNetOfficeQueueName)
    private readonly TicketNetOfficeQueue: Queue,
    @InjectQueue(PendencyNetOfficeQueueName)
    private readonly PendencyNetOfficeQueue: Queue,
    @InjectQueue(CheckPendingNetOfficeIntegrationsProcessorQueueName)
    private readonly CheckPendingNetOfficeIntegrationsProcessorQueue: Queue
  ) {
    // this.CompanyNetOfficeQueue.add(
    //   'CompanyNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */10 * * * *'
    //     }
    //   }
    // );
    this.CompanyNetOfficeQueue.removeRepeatable('CompanyNetOffice', {
      pattern: '0 */10 * * * *'
    });
    // this.ProjectNetOfficeQueue.add(
    //   'ProjectNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */10 * * * *'
    //     }
    //   }
    // );
    this.ProjectNetOfficeQueue.removeRepeatable('ProjectNetOffice', {
      pattern: '0 */10 * * * *'
    });
    // this.ScopeNetOfficeQueue.add(
    //   'ScopeNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */10 * * * *'
    //     }
    //   }
    // );
    this.ScopeNetOfficeQueue.removeRepeatable('ScopeNetOffice', {
      pattern: '0 */10 * * * *'
    });
    // this.TicketNetOfficeQueue.add(
    //   'TicketNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */10 * * * *'
    //     }
    //   }
    // );
    this.TicketNetOfficeQueue.removeRepeatable('TicketNetOffice', {
      pattern: '0 */10 * * * *'
    });
    // this.PendencyNetOfficeQueue.add(
    //   'PendencyNetOffice',
    //   {},
    //   {
    //     repeat: {
    //       pattern: '0 */30 * * * *'
    //     }
    //   }
    // );
    this.PendencyNetOfficeQueue.removeRepeatable('PendencyNetOffice', {
      pattern: '0 */30 * * * *'
    });

    this.CheckPendingNetOfficeIntegrationsProcessorQueue.add(
      CheckPendingNetOfficeIntegrationsProcessorQueueName,
      {},
      {
        repeat: {
          pattern: '1-59/5 * * * *' // começa no minuto 1, depois de 5 em 5
        }
      }
    );
  }
}
