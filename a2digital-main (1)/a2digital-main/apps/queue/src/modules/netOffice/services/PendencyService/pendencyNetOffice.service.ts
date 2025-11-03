import * as fs from 'node:fs';
import * as path from 'node:path';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import axios from 'axios';
import type { Job } from 'bullmq';
import { type TaskPendency, TaskStatuses } from 'database';
import type { CreatePendencyDTO } from 'src/modules/pendencies/dtos/CreatePendency.dto';
import type { IPendenciesRepository } from 'src/modules/pendencies/repositories/pendency.repository.interface';
import {
  type IProtocolsRepository,
  IProtocolsRepositoryToken
} from 'src/modules/protocols/storage/repositories/ProtocolsRepository';
import type { IRequirementsRepository } from 'src/modules/requirements/repositories/requirement.repository.interface';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { StorageService } from 'storage';
import type { IPendencyNetOfficeService } from './pendencyNetOffice.interface';

@Injectable()
export class PendencyNetOfficeService implements IPendencyNetOfficeService {
  constructor(
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository,

    @Inject('IPendenciesRepository')
    private pendenciesRepository: IPendenciesRepository,

    @Inject(IProtocolsRepositoryToken)
    private protocolsRepository: IProtocolsRepository,

    @Inject('IRequirementsRepository')
    private readonly requirementsRepository: IRequirementsRepository,

    @Inject('NOTIFICATIONS_SERVICE')
    private client: ClientProxy,

    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  async createPendency(item: IPendencyNetOfficeService.Params, job: Job): Promise<TaskPendency> {
    job.log(`🟡 [PENDENCY] Iniciando criação de pendência (externalId: ${item.id})`);

    const task = await this.taskRepository.findByExternalId(item.secao_id);

    if (!task) {
      job.log(`❌ [TASK] Não encontrada para externalId = ${item.secao_id}`);
      throw new NotFoundException(`Task with external id = ${item.secao_id} not found`);
    }
    job.log(`✅ [TASK] Encontrada (id: ${task.id}, externalId: ${item.secao_id})`);

    if (item?.ca_527 === 'Aguardando Cliente') {
      job.log(
        `📝 [STATUS] Atualizando status da task [ID: ${task.idNav}] para "Aguardando Cliente"`
      );
      task.status = TaskStatuses.WAITING_FOR_CUSTOMER;
      await this.taskRepository.update(task.idNav, {
        status: TaskStatuses.WAITING_FOR_CUSTOMER
      });
      job.log(`✅ [STATUS] Task atualizada para "Aguardando Cliente"`);
    }

    let data = {} as CreatePendencyDTO;

    if (item?.ca_1872) {
      job.log(`🔎 [PROTOCOL] Buscando protocolo pelo código: ${item.ca_1872}`);
      const protocol = await this.protocolsRepository.findByCode(item.ca_1872);

      const taskPendency = await this.pendenciesRepository.findLastByTaskId(task.id);

      data = {
        taskId: task.id,
        status: task.status,
        protocolId: protocol.id,
        title: taskPendency?.title,
        externalBuild184Id: item.id.toString(),
        externalBuild87Id: taskPendency?.externalBuild87Id
      };
      job.log(`✅ [PROTOCOL] Protocolo encontrado (id: ${protocol.id}), dados preparados`);
    } else {
      job.log('🔄 [PENDENCY] Nenhum protocolo informado, verificando última pendência da task...');
      const taskPendency = await this.pendenciesRepository.findLastByTaskId(task.id);

      const isWaitingForCustomer = item?.ca_527 === 'Aguardando Cliente';

      data = {
        taskId: task.id,
        title: item.ca_526,
        protocolId: taskPendency?.protocolId,
        externalBuild87Id: item.id.toString(),
        externalBuild184Id: taskPendency?.externalBuild184Id,
        issueAt: isWaitingForCustomer ? new Date() : undefined,
        status: isWaitingForCustomer ? TaskStatuses.WAITING_FOR_CUSTOMER : task.status
      };
      job.log('📌 [PENDENCY] Dados preparados para criação da pendência');
    }

    const createdPendency = await this.pendenciesRepository.create(data);
    job.log(
      `🚀 [PENDENCY] Pendência criada com sucesso (id: ${createdPendency.id}, taskId: ${task.id})`
    );

    if (item.ca_2006?.length || (item.ca_1750?.length && item?.ca_527 === 'Via Registrada')) {
      const containerName = `task-pendency-${task.id}`;
      const files = item.ca_2006 || item.ca_1750;

      job.log(
        `📂 [ATTACHMENTS] ${files.length} arquivos encontrados para upload (container: ${containerName})`
      );

      for await (const hash of files) {
        job.log(`⬇️ [ATTACHMENTS] Baixando arquivo (hash: ${hash})`);
        const { buffer, fileName } = await this.downloadFile(hash);

        job.log(`⬆️ [ATTACHMENTS] Enviando arquivo para storage: ${fileName}`);
        await this.storageService.uploadBuffer(buffer, fileName, containerName);

        const document = await this.requirementsRepository.createDocument(
          `/${containerName}/${fileName}`
        );
        job.log(`📄 [DOCUMENT] Documento criado no repositório (id: ${document.id})`);

        const requirement = await this.requirementsRepository.create({
          taskId: task.id,
          documentId: document.id,
          title: createdPendency.idNav
        });
        job.log(
          `✅ [REQUIREMENT] Requisito criado (id: ${requirement.id}) e vinculado à pendência ${createdPendency.id}`
        );
      }
    } else {
      job.log('ℹ️ [ATTACHMENTS] Nenhum anexo encontrado para esta pendência');
    }

    job.log(`🎯 [PENDENCY] Finalizado com sucesso (pendênciaId: ${createdPendency.id})`);
    return createdPendency;
  }

  async updatePendency(item: IPendencyNetOfficeService.Params, job: Job): Promise<TaskPendency> {
    return this.createPendency(item, job);
  }

  private getFileName(contentDisposition: string): string {
    if (contentDisposition) {
      const matches = contentDisposition.match(/filename="([^"]*)"/);
      // biome-ignore lint/complexity/useOptionalChain: <explanation>
      if (matches && matches[1]) {
        return matches[1];
      }
    } else {
      return 'document.pdf';
    }
  }

  private async downloadFile(hash: string) {
    const response = await axios.get(`https://www.netoffice.com.br/get-file/${hash}`, {
      responseType: 'arraybuffer'
    });

    const buffer: any = Buffer.from(response.data, 'binary');
    const contentDisposition = response.headers['content-disposition'];
    const fileName = this.getFileName(contentDisposition);

    return { buffer, fileName };
  }
}
