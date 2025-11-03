import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { formatRegexAccents, removeAllTags } from 'src/shared/utils/string.utils';
import type { IBusinessItemDTO, ITicket } from '../../dtos';
import { ScopeNetOfficeService, TicketNetOfficeService } from '../../services';

@Injectable()
export class TicketNetOfficeJob {
  constructor(
    @Inject(ScopeNetOfficeService)
    private readonly scopeService: ScopeNetOfficeService,
    @Inject(TicketNetOfficeService)
    private readonly ticketService: TicketNetOfficeService,
    @Inject('IScopeRepository')
    private scopeRepository: IScopeRepository,
    @Inject('ITaskRepository')
    private taskRepository: ITaskRepository,
    @Inject(INetOfficeServiceToken) private readonly netOfficeService: INetOfficeService,
    @InjectQueue('CreateTicketNetOffice') private readonly createTicketNetOfficeQueue: Queue,
    @InjectQueue('UpdateTicketNetOffice') private readonly updateTicketNetOfficeQueue: Queue
  ) {}

  public async executeJob() {
    // const scopes = await this.scopeRepository.findAll();
    // try {
    //   for await (const scope of scopes) {
    //     const tickets = await this.netOfficeService.getTickets({
    //       relacaoId: scope.project?.externalId
    //     });
    //     if (!tickets || tickets.length === 0) {
    //       continue;
    //     }
    //     for await (const ticket of tickets) {
    //       if (ticket.conexoes_origem_negocio) {
    //         for await (const businessId of ticket.conexoes_origem_negocio) {
    //           const items = await this.getBusinessItems(businessId);
    //           if (!items || items.length === 0) continue;
    //           for await (const item of items) {
    //             if (item.pai !== '0') {
    //               const tasks = await this.getTickets(item, scope.project?.externalId);
    //               if (!tasks || tasks.length === 0) continue;
    //               for await (const task of tasks) {
    //                 const taskStatus = await this.ticketService.getTaskStatus(
    //                   task.status,
    //                   task.fluxo_progresso
    //                 );
    //                 const projectStatus = task.fluxo_etapa_titulo
    //                   ? await this.getProjectStatus(task.fluxo_etapa_titulo)
    //                   : EProjectStatus.OPENING;
    //                 const existingTask = await this.taskRepository.findByExternalId(task.id);
    //                 if (!existingTask) {
    //                   await this.createTicketNetOfficeQueue.add('CreateTicketNetOffice', {
    //                     item: task,
    //                     scopeId: item.pai
    //                   });
    //                 } else if (
    //                   existingTask.description !== removeAllTags(task.descricao) ||
    //                   existingTask.title !== task.assunto ||
    //                   existingTask.status !== taskStatus ||
    //                   existingTask.stepFlow !== projectStatus ||
    //                   (existingTask.institution?.title || null) !== task.fluxo_titulo ||
    //                   (task.campos_adicionais['1243'] &&
    //                     existingTask.serviceTitle !== task.campos_adicionais['1243']) ||
    //                   (task.campos_adicionais['80'] &&
    //                     existingTask.serviceCity !== task.campos_adicionais['80']) ||
    //                   (task.campos_adicionais['1244'] &&
    //                     existingTask.serviceUF !== task.campos_adicionais['1244'])
    //                 ) {
    //                   await this.updateTicketNetOfficeQueue.add('UpdateTicketNetOffice', {
    //                     item: task,
    //                     task: existingTask
    //                   });
    //                 }
    //               }
    //             }
    //           }
    //         }
    //       }
    //     }
    //   }
    // } catch (e) {
    //   console.error('Erro ao executar o job TicketNetOffice', e);
    // }
  }

  public async getBusinessItems(businessId: string): Promise<IBusinessItemDTO[] | null> {
    const business = await this.netOfficeService.getBusiness(businessId);

    if (!business) {
      return null;
    }

    return business.itens;
  }

  public async getTickets(
    item: IBusinessItemDTO,
    projectExternalId: string
  ): Promise<ITicket[] | null> {
    const tasks = await this.netOfficeService.getTickets({
      canalAberturaId: item.id
    });

    if (!tasks || tasks.length === 0) {
      return null;
    }

    return tasks.filter((task) => task.workspace_projeto_equipe === projectExternalId);
  }

  public async getProjectStatus(statusNetOffice: string): Promise<EProjectStatus> {
    const projectStatusNetOffice = formatRegexAccents(statusNetOffice).toLowerCase();
    let projectStatus: EProjectStatus;

    if (
      projectStatusNetOffice === 'planejamento inicial e responsavel' ||
      projectStatusNetOffice === 'time'
    ) {
      projectStatus = EProjectStatus.OPENING;
    } else if (projectStatusNetOffice === 'processo') {
      projectStatus = EProjectStatus.ELABORATION;
    } else if (
      projectStatusNetOffice === 'concluido' ||
      projectStatusNetOffice === 'concluir' ||
      projectStatusNetOffice === 'cancelar' ||
      projectStatusNetOffice === 'cancelado' ||
      projectStatusNetOffice === 'cancelamento'
    ) {
      projectStatus = EProjectStatus.CONCLUSION;
    } else if (projectStatusNetOffice === 'suspenso' || projectStatusNetOffice === 'suspender') {
      projectStatus = EProjectStatus.SUSPENDED;
    } else {
      projectStatus = EProjectStatus.PROTOCOL;
    }

    return projectStatus;
  }
}
