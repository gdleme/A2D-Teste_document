import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Job } from 'bullmq';
import {
  type IBillingsRepository,
  IBillingsRepositoryToken
} from 'src/modules/billings/storage/repositories/BillingsRepository';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IBillingNetOfficeService } from './IBillingNetOffice.service';

@Injectable()
export class BillingNetOfficeService implements IBillingNetOfficeService {
  constructor(
    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository,

    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,

    @Inject(IBillingsRepositoryToken)
    private readonly billingRepository: IBillingsRepository,

    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService
  ) {}

  public async create(
    params: IBillingNetOfficeService.CreateParams,
    job: Job
  ): Promise<IBillingNetOfficeService.Result[]> {
    const results = [];

    for await (const service of params.servicesBilling) {
      job.log(`⏳ Processando serviceId=${service.serviceId}`);

      const task = await this.taskRepository.findByExternalId(service.serviceId.toString());

      if (!task) {
        job.log(`❌ Task com externalId=${service.serviceId} não encontrada`);
        throw new NotFoundException(
          `Task with external id = ${service.serviceId.toString()} not found`
        );
      }
      job.log(`✅ Task encontrada (id=${task.id})`);

      const netOfficeTicket = await this.netOfficeService.getTicketById(
        service.serviceId.toString()
      );

      if (!netOfficeTicket) {
        job.log(`❌ NetOffice Ticket com id=${service.serviceId} não encontrado`);
        throw new NotFoundException(`NetOffice Ticket com id=${service.serviceId} não encontrado`);
      }
      job.log(`✅ NetOffice Ticket carregado (id=${netOfficeTicket.id})`);

      const project = await this.projectRepository.findByExternalId(
        netOfficeTicket.workspace_projeto_equipe
      );

      if (!project) {
        job.log(
          `❌ Project com externalId=${netOfficeTicket.workspace_projeto_equipe} não encontrado`
        );
        throw new NotFoundException(
          `Project with externalId = ${netOfficeTicket.workspace_projeto_equipe} not found`
        );
      }
      job.log(`✅ Project encontrado (id=${project.id})`);

      const billing = await this.billingRepository.create({
        projectId: project.id,
        pendingBilling: Number(service.serviceDetails.pendingBilling)
      });

      await this.taskRepository.update(task.idNav, { billingId: billing.id });
      job.log(`💰 Billing criado (id=${billing.id})`);

      results.push(billing);
    }

    job.log(`🎉 Finalizado com sucesso - ${results.length} billings criados`);

    return results;
  }

  public async update(params: IBillingNetOfficeService.UpdateParams, job: Job): Promise<void> {
    for await (const service of params.servicesBilling) {
      job.log(`⏳ Processando atualização do serviceId=${service.serviceId}`);

      const task = await this.taskRepository.findByExternalId(service.serviceId.toString());
      if (!task) {
        job.log(`❌ [TASK] Task com externalId=${service.serviceId} não encontrada`);
        throw new NotFoundException(
          `Task with external id = ${service.serviceId.toString()} not found`
        );
      }
      job.log(`✅ [TASK] Task encontrada (id=${task.id})`);

      const netOfficeTicket = await this.netOfficeService.getTicketById(
        service.serviceId.toString()
      );
      if (!netOfficeTicket) {
        job.log(`❌ [NETOFFICE] Ticket com id=${service.serviceId} não encontrado`);
        throw new NotFoundException(`NetOffice Ticket com id=${service.serviceId} não encontrado`);
      }
      job.log(`✅ [NETOFFICE] Ticket carregado (id=${netOfficeTicket.id})`);

      const project = await this.projectRepository.findByExternalId(
        netOfficeTicket.workspace_projeto_equipe
      );
      if (!project) {
        job.log(
          `❌ [PROJECT] Project com externalId=${netOfficeTicket.workspace_projeto_equipe} não encontrado`
        );
        throw new NotFoundException(
          `Project with externalId = ${netOfficeTicket.workspace_projeto_equipe} not found`
        );
      }
      job.log(`✅ [PROJECT] Project encontrado (id=${project.id})`);

      const billing = await this.billingRepository.findByProjectIdAndTaskId(project.id, task.id);
      if (!billing) {
        job.log(
          `❌ [BILLING] Billing não encontrado para projectId=${project.id} e taskId=${task.id}`
        );
        throw new NotFoundException(
          `Billing with projectId = ${project.id} and taskId = ${task.id} not found`
        );
      }
      job.log(`✅ [BILLING] Billing encontrado (id=${billing.id})`);

      await this.billingRepository.update({
        id: billing.id,
        pendingBilling: Number(service.serviceDetails.pendingBilling)
      });
      job.log(
        `💰 [BILLING] Billing atualizado com sucesso (id=${billing.id}, pendingBilling=${service.serviceDetails.pendingBilling})`
      );
    }

    job.log('🎉 [UPDATE] Atualização de todos os billings concluída com sucesso');
  }
}
