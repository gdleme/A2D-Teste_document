import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { TaskStatuses } from 'database';
import type { IPendenciesRepository } from 'src/modules/pendencies/repositories/pendency.repository.interface';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { formatRegexAccents } from 'src/shared/utils/string.utils';
import { TicketNetOfficeService } from '../../services';
import { PendencyNetOfficeService } from '../../services/PendencyService/pendencyNetOffice.service';

@Injectable()
export class PendencyNetOfficeJob {
  constructor(
    @Inject(PendencyNetOfficeService)
    private readonly pendencyService: PendencyNetOfficeService,
    @Inject(TicketNetOfficeService)
    private readonly ticketService: TicketNetOfficeService,
    @Inject('IPendenciesRepository')
    private pendenciesRepository: IPendenciesRepository,
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository,
    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService,
    @InjectQueue('CreatePendencyNetOffice') private readonly createPendencyNetOfficeQueue: Queue,
    @InjectQueue('UpdatePendencyNetOffice') private readonly updatePendencyNetOfficeQueue: Queue
  ) {}

  public async executeJob() {
    const tasks = await this.taskRepository.findPossiblePendencies();

    for (const task of tasks) {
      const taskPendencies = await this.netOfficeService.getPendencies(task.externalId);

      for (const taskPendency of taskPendencies.data) {
        if (taskPendency.status !== TaskStatuses.CLOSED) {
          if (formatRegexAccents(taskPendency.ca_527).toLowerCase() === 'protocolo') {
            await this.taskRepository.update(task.idNav, {
              protocol: taskPendency['ca_526'],
              protocoled: new Date(taskPendency['ca_525'])
            });
          } else if (formatRegexAccents(taskPendency.ca_527).toLowerCase() === 'pendencia') {
            const pendency = await this.pendenciesRepository.findByExternalId(taskPendency.id);

            if (pendency) {
              if (pendency.title === taskPendency['ca_526']) continue;

              await this.updatePendencyNetOfficeQueue.add('UpdatePendencyNetOffice', {
                item: taskPendency
              });
            } else {
              await this.createPendencyNetOfficeQueue.add('CreatePendencyNetOffice', {
                item: taskPendency
              });
            }
          } else {
          }
        } else {
        }
      }
    }
  }
}
