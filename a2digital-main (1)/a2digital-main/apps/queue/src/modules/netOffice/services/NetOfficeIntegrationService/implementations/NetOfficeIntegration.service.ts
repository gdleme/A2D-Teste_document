import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Job, Queue } from 'bullmq';
import { NetOfficeIntegrationStatus } from 'database';
import { NetOfficeWebhookEventEnum } from 'src/modules/netOffice/enums/NetOfficeWebhookEvent.enum';
import { NetOfficeWebhookMethodEnum } from 'src/modules/netOffice/enums/NetOfficeWebhookMethod.enum';
import {
  type INetOfficeIntegrationsRepository,
  INetOfficeIntegrationsRepositoryToken
} from 'src/modules/netOffice/storage/repositories';
import type { INetOfficeIntegrationService } from '../interfaces/INetOfficeIntegration.service';

@Injectable()
export class NetOfficeIntegrationService implements INetOfficeIntegrationService {
  private readonly options = { attempts: 3, backoff: { type: 'fixed', delay: 5 * 60 * 1000 } }; // 5 minutos em ms

  constructor(
    @Inject(INetOfficeIntegrationsRepositoryToken)
    private readonly netOfficeIntegrationsRepository: INetOfficeIntegrationsRepository,

    @InjectQueue('ProcessNetOfficeIntegrationProcessor')
    private readonly processNetOfficeIntegrationProcessorQueue: Queue,

    @InjectQueue('CreateCompanyNetOffice')
    private readonly createCompanyNetOfficeQueue: Queue,

    @InjectQueue('UpdateCompanyNetOffice')
    private readonly updateCompanyNetOfficeQueue: Queue,

    @InjectQueue('CreateServiceLoteNetOffice')
    private readonly createServiceLoteNetOfficeQueue: Queue,

    @InjectQueue('CreateProjectNetOffice')
    private readonly createProjectNetOfficeQueue: Queue,

    @InjectQueue('UpdateProjectNetOffice')
    private readonly updateProjectNetOfficeQueue: Queue,

    @InjectQueue('UpdateTicketNetOffice')
    private readonly updateTicketNetOfficeQueue: Queue,

    @InjectQueue('CreatePendencyNetOffice')
    private readonly createPendencyNetOfficeQueue: Queue,

    @InjectQueue('UpdatePendencyNetOffice')
    private readonly updatePendencyNetOfficeQueue: Queue,

    @InjectQueue('CreateBillingNetOffice')
    private readonly createBillingNetOfficeQueue: Queue,

    @InjectQueue('UpdateBillingNetOffice')
    private readonly updateBillingNetOfficeQueue: Queue
  ) {}

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  public async processPendingIntegrations(job: Job): Promise<void> {
    job.log('[INFO] 🔄 Processando integrações pendentes...');

    const pendingIntegrations =
      await this.netOfficeIntegrationsRepository.findPendingIntegrations();

    job.log(`[INFO] 📦 Encontradas ${pendingIntegrations.length} integrações pendentes`);

    for await (const integration of pendingIntegrations) {
      job.log(`[INFO] ➡️ Integração #${integration.id} (${integration.eventType})`);

      await this.netOfficeIntegrationsRepository.updateIntegrationStatus({
        id: integration.id,
        status: NetOfficeIntegrationStatus.PROCESSING
      });

      await this.processNetOfficeIntegrationProcessorQueue.add(
        'ProcessNetOfficeIntegrationProcessor',
        integration
      );

      job.log(`[SUCCESS] ✅ Integração #${integration.id} processada com sucesso`);
    }

    if (!pendingIntegrations.length) {
      job.log('[WARN] 🟡 Nenhuma integração pendente encontrada');
    }

    await this.delay(5000); // 5 seconds
  }

  public async processIntegration(
    job: INetOfficeIntegrationService.ProcessIntegrationParams
  ): Promise<boolean> {
    try {
      job.log(`[INFO] 📦 Processando integração #${job.data.id} (${job.data.eventType})`);

      const integration = await this.netOfficeIntegrationsRepository.findById(job.data.id);

      if (!integration) {
        job.log(`[ERROR] ❌ Integração #${job.data.id} (${job.data.eventType}) não encontrada`);
        return false;
      }

      const payload = this.parseIntegrationPayload(integration.payload);

      switch (job.data.eventType) {
        case NetOfficeWebhookEventEnum.CUSTOMER:
          job.log(
            `[INFO] 📦 Processando integração de cliente #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          if (payload.method === NetOfficeWebhookMethodEnum.CREATE) {
            this.createCompanyNetOfficeQueue.add('CreateCompanyNetOffice', payload.data);
          } else if (payload.method === NetOfficeWebhookMethodEnum.UPDATE) {
            this.updateCompanyNetOfficeQueue.add('UpdateCompanyNetOffice', payload.data);
          }

          break;
        case NetOfficeWebhookEventEnum.GED:
          job.log(
            `[INFO] 📦 Processando integração de GED #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          if (payload.method === NetOfficeWebhookMethodEnum.CREATE) {
            this.createProjectNetOfficeQueue.add('CreateProjectNetOffice', payload.data);
          } else if (payload.method === NetOfficeWebhookMethodEnum.UPDATE) {
            this.updateProjectNetOfficeQueue.add('UpdateProjectNetOffice', payload.data);
          }
          break;
        case NetOfficeWebhookEventEnum.INVOICE:
          job.log(
            `[INFO] 📦 Processando integração de fatura #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          if (payload.method === NetOfficeWebhookMethodEnum.CREATE) {
            this.createBillingNetOfficeQueue.add(
              'CreateBillingNetOffice',
              payload.data,
              this.options
            );
          } else if (payload.method === NetOfficeWebhookMethodEnum.UPDATE) {
            this.updateBillingNetOfficeQueue.add(
              'UpdateBillingNetOffice',
              payload.data,
              this.options
            );
          }
          break;
        case NetOfficeWebhookEventEnum.SERVICES_LOTE:
          job.log(
            `[INFO] 📦 Processando integração de lote de serviços #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          this.createServiceLoteNetOfficeQueue.add('CreateServiceLoteNetOffice', payload.data);
          break;
        case NetOfficeWebhookEventEnum.BUILDER_ADD:
          job.log(
            `[INFO] 📦 Processando integração de adição de builder #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          this.createPendencyNetOfficeQueue.add(
            'CreatePendencyNetOffice',
            payload.data,
            this.options
          );

          break;
        case NetOfficeWebhookEventEnum.BUILDER_EDIT:
          job.log(
            `[INFO] 📦 Processando integração de edição de builder #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          this.updatePendencyNetOfficeQueue.add(
            'UpdatePendencyNetOffice',
            payload.data,
            this.options
          );

          break;

        case NetOfficeWebhookEventEnum.SERVICE:
          job.log(
            `[INFO] 📦 Processando integração de serviços #${integration.eventId} (${integration.eventType}): ${this.formatIntegrationPayload(payload)}`
          );

          if (payload.method === NetOfficeWebhookMethodEnum.CREATE) {
          } else if (payload.method === NetOfficeWebhookMethodEnum.UPDATE) {
            this.updateTicketNetOfficeQueue.add(
              'UpdateTicketNetOffice',
              payload.data,
              this.options
            );
          }
          break;

        default:
          break;
      }

      await this.netOfficeIntegrationsRepository.updateIntegrationStatus({
        id: integration.id,
        status: NetOfficeIntegrationStatus.COMPLETED
      });

      return true;
    } catch (error) {
      job.log(`[ERROR] ❌ Integração #${job.data.id} (${job.data.eventType}) falhou: ${error}`);

      await this.netOfficeIntegrationsRepository.updateIntegrationStatus({
        id: job.data.id,
        errorMessage: error.message,
        status: NetOfficeIntegrationStatus.FAILED
      });
      return false;
    }
  }

  private parseIntegrationPayload(payload: any): any {
    return JSON.parse(payload);
  }

  private formatIntegrationPayload(data: any): any {
    return JSON.stringify(data, null, 2);
  }
}
