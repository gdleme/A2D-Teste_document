import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Job } from 'bullmq';

import type { IInstitutionsRepository } from 'src/modules/institutions/repositories/IInstitutions.repository';

import { type Scope, TaskStatuses } from 'database';
import type { IPendenciesRepository } from 'src/modules/pendencies/repositories/pendency.repository.interface';
import { EProjectStatus } from 'src/modules/projects/enums/projectStatus.enum';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { formatRegexAccents, removeAllTags } from 'src/shared/utils/string.utils';
import { ProjectNetOfficeService } from '../ProjectService/projectNetOffice.service';
import type { ITicketNetOfficeService } from './ticketNetOffice.interface';

@Injectable()
export class TicketNetOfficeService implements ITicketNetOfficeService {
  constructor(
    @Inject('ITaskRepository')
    private readonly taskRepository: ITaskRepository,

    @Inject('IInstitutionsRepository')
    private institutionsRepository: IInstitutionsRepository,

    @Inject('IUsersRepository')
    private usersRepository: IUsersRepository,

    @Inject('IScopeRepository')
    private readonly scopeRepository: IScopeRepository,

    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,

    @Inject('IPendenciesRepository')
    private pendenciesRepository: IPendenciesRepository,

    @Inject(ProjectNetOfficeService)
    private readonly projectNetOfficeService: ProjectNetOfficeService,

    @Inject(INetOfficeServiceToken)
    private readonly netOfficeService: INetOfficeService
  ) {}
  public async createTicket(
    params: ITicketNetOfficeService.Params,
    scopeId: number,
    _job: Job
  ): Promise<ITicketNetOfficeService.Result> {
    const ticketNetOffice = await this.netOfficeService.getTicketById(params.id.toString());

    let assignedToId = null;

    if (ticketNetOffice?.operador && ticketNetOffice?.operador_nome) {
      const assignedTo = await this.usersRepository.findOrCreateA2UserByEmail(
        ticketNetOffice.operador,
        ticketNetOffice.operador_nome
      );

      assignedToId = assignedTo.id;
    }

    let institutionId = null;

    if (ticketNetOffice?.fluxo_titulo) {
      institutionId = await this.updateInstitution(ticketNetOffice.fluxo_titulo);
    }

    const parsedDate = ticketNetOffice.data_desejada
      ? new Date(ticketNetOffice.data_desejada)
      : null;

    const estimatedAt = !parsedDate || Number.isNaN(parsedDate.getTime()) ? null : parsedDate;

    const createdDate = ticketNetOffice.data_criacao
      ? new Date(ticketNetOffice.data_criacao)
      : new Date();
    const updatedDate = ticketNetOffice.data_update
      ? new Date(ticketNetOffice.data_update)
      : createdDate;

    const task = await this.taskRepository.create({
      scopeId: scopeId,
      title: params.title,
      updatedAt: updatedDate,
      createdAt: createdDate,
      serviceUF: params.state,
      assignedTo: assignedToId,
      estimatedAt: estimatedAt,
      protocoled: createdDate,
      institutionId: institutionId,
      serviceTitle: params.descrition,
      externalId: params.id.toString(),
      protocol: ticketNetOffice.protocolo,
      operationalTicket: params.id.toString(),
      status: this.getTaskStatus(params.taskStatus),
      serviceCity: this.formatRegexAccents(params.city),
      description: removeAllTags(ticketNetOffice.descricao)
    });

    await this.updatedProjectStatus(scopeId);

    return task;
  }

  private formatRegexAccents(data: string) {
    return data
      .replace(/[aáàäâã]/gi, 'a')
      .replace(/[eéëèêẽ]/gi, 'e')
      .replace(/[iíïìĩî]/gi, 'i')
      .replace(/[oóöòõô]/gi, 'o')
      .replace(/[uüúùũû]/gi, 'u')
      .replace(/[cç]/gi, 'c')
      .replace(/[nñ]/gi, 'n')
      .toLocaleUpperCase()
      .trim();
  }

  private async findByExternalId(id: string, job: Job) {
    job.log(`[INFO] 🔎 Buscando task por externalId = ${id}...`);

    const task = await this.taskRepository.findByExternalId(id);

    if (!task) {
      job.log(
        `[WARN] ⚠️ Nenhuma task encontrada com externalId = ${id}. Criando projeto, escopos e tarefas...`
      );

      // return this.createProjectAndScopesAndTasks(id, job);

      throw new NotFoundException(
        `Nenhuma task encontrada com externalId = ${id}. Criando projeto, escopos e tarefas...`
      );
    }

    job.log(`[SUCCESS] ✅ Task encontrada (idNav = ${task.idNav}, title = "${task.title}")`);
    return task;
  }

  public async updateTicket(
    params: ITicketNetOfficeService.Params,
    job: Job
  ): Promise<ITicketNetOfficeService.Result> {
    job.log(`[INFO] 🚀 Iniciando atualização do ticket (id = ${params.id})...`);
    const update: Record<string, unknown> = {};

    const task = await this.findByExternalId(params.id.toString(), job);

    job.log(`[INFO] 📥 Buscando ticket NetOffice pelo id = ${params.id}...`);
    const ticketNetOffice = await this.netOfficeService.getTicketById(params.id.toString());

    if (params.title !== task.title) {
      job.log(`[INFO] ✏️ Atualizando título: "${task.title}" → "${params.title}"`);
      update.title = params.title;
    }

    if (removeAllTags(ticketNetOffice.descricao) !== task.description) {
      job.log('[INFO] ✏️ Atualizando descrição da task.');
      update.description = removeAllTags(ticketNetOffice.descricao);
    }

    if (params.descrition !== task.serviceTitle) {
      job.log(`[INFO] ✏️ Atualizando serviceTitle: "${task.serviceTitle}" → "${params.descrition}"`);
      update.serviceTitle = params.descrition;
    }

    if (this.formatRegexAccents(params.city) !== this.formatRegexAccents(task.serviceCity)) {
      job.log(`[INFO] 🏙️ Atualizando cidade: "${task.serviceCity}" → "${params.city}"`);
      update.serviceCity = this.formatRegexAccents(params.city);
    }

    if (params.state !== task.serviceUF) {
      job.log(`[INFO] 🌎 Atualizando UF: "${task.serviceUF}" → "${params.state}"`);
      update.serviceUF = params.state;
    }

    if (task.protocol !== ticketNetOffice.protocolo) {
      job.log(
        `[INFO] 📝 Atualizando protocolo: "${task.protocol}" → "${ticketNetOffice.protocolo}"`
      );
      update.protocol = ticketNetOffice.protocolo;
    }

    if (ticketNetOffice?.fluxo_titulo !== (task.institution?.title || null)) {
      job.log(
        `[INFO] 🏛️ Atualizando instituição: "${task.institution?.title || 'null'}" → "${ticketNetOffice?.fluxo_titulo}"`
      );
      update.institutionId = await this.updateInstitution(ticketNetOffice.fluxo_titulo);
    }

    if (ticketNetOffice?.operador && ticketNetOffice?.operador_nome) {
      const assignedTo = await this.usersRepository.findOrCreateA2UserByEmail(
        ticketNetOffice.operador,
        ticketNetOffice.operador_nome
      );

      if (assignedTo.id !== task.assignedTo) {
        job.log(
          `[INFO] 👤 Atualizando responsável: (oldId = ${task.assignedTo}, newId = ${assignedTo.id})`
        );
        update.assignedTo = assignedTo.id;
      }
    }

    update.status = this.getTaskStatus(params.taskStatus);

    job.log(`[INFO] 💾 Salvando alterações da task (id = ${task.idNav})...`);
    const updatedTask = await this.taskRepository.update(task.idNav, update);

    if (update.status !== task.status) {
      await this.updatedProjectStatus(task.scopeId);
    }

    await this.createOrUpdateTaskPendency(updatedTask.id, update.status.toString());

    job.log(
      `[SUCCESS] 🎉 Task atualizada com sucesso (id = ${updatedTask.idNav}, externalId = ${updatedTask.externalId})`
    );

    return updatedTask;
  }

  public async createOrUpdateTaskPendency(taskId: number, status: string) {
    const taskPendency = await this.pendenciesRepository.findLastByTaskId(taskId);

    if (taskPendency) {
      if (taskPendency.issueAt === null) {
        await this.pendenciesRepository.update({
          status: status,
          issueAt: new Date(),
          id: taskPendency.id
        });

        return;
      }

      if (taskPendency.status !== TaskStatuses.WAITING_FOR_CUSTOMER) {
        await this.pendenciesRepository.create({
          taskId: taskId,
          status: status,
          title: taskPendency?.title,
          issueAt: taskPendency?.issueAt,
          protocolId: taskPendency?.protocolId,
          externalBuild87Id: taskPendency?.externalBuild87Id,
          externalBuild184Id: taskPendency?.externalBuild184Id
        });

        return;
      }
    }
  }

  async updateInstitution(title?: string): Promise<number | null> {
    if (!title) {
      return null;
    }

    const institution = await this.institutionsRepository.findOrCreateInstitutionByTitle(title);

    return institution.id;
  }

  private async createProjectAndScopesAndTasks(taskId: string, job: Job) {
    job.log(`[INFO] 🚀 Iniciando criação de projeto, escopos e tarefas (taskId = ${taskId})...`);

    const netOfficeTask = await this.netOfficeService.getTicketById(taskId);
    job.log(`[INFO] 🔎 Buscando ticket NetOffice pelo taskId = ${taskId}...`);

    const project = await this.projectNetOfficeService.findByExternalIdOrCreateIfNotExists(
      netOfficeTask.workspace_projeto_equipe
    );
    job.log(
      `[SUCCESS] 🏗️ Projeto encontrado/criado (externalId = ${project.externalId}, id = ${project.id})`
    );

    job.log(
      `[INFO] 📥 Buscando tickets relacionados ao projeto externalId = ${project.externalId}...`
    );
    const netOfficeTickets = await this.netOfficeService.getTickets({
      relacaoId: project.externalId
    });

    const filteredTickets = netOfficeTickets.filter((ticket) => ticket.conexoes_origem_negocio);
    job.log(`[INFO] 📑 Tickets filtrados: ${filteredTickets.length} com conexões de negócio.`);

    const scopes: Scope[] = [];
    for await (const ticket of filteredTickets) {
      const netOfficeBusiness = await this.netOfficeService.getBusiness(
        ticket.conexoes_origem_negocio[0]
      );

      job.log(
        `[INFO] 📝 Processando negócio (businessId = ${ticket.conexoes_origem_negocio[0]})...`
      );

      const filteredItems = netOfficeBusiness.itens.filter((item) => item.pai === '0');
      job.log(`[INFO] 📂 Itens raiz encontrados: ${filteredItems.length}`);

      for await (const item of filteredItems) {
        let scope = await this.scopeRepository.findByExternalId(item.id.toString());

        if (!scope) {
          job.log(
            `[INFO] 🏗️ Criando novo escopo (externalId = ${item.id}, title = "${item.produto}")...`
          );
          scope = await this.scopeRepository.create({
            title: item.produto,
            projectId: project.id,
            externalId: item.id.toString()
          });
          job.log(`[SUCCESS] ✅ Escopo criado (idNav = ${scope.idNav}, title = "${scope.title}")`);
        } else {
          job.log(
            `[WARN] ⚠️ Escopo já existente (idNav = ${scope.idNav}), atualizando título se necessário...`
          );
          scope = await this.scopeRepository.update(scope.idNav, {
            title: item.produto !== scope.title ? item.produto : scope.title
          });
          job.log(
            `[SUCCESS] 🔄 Escopo atualizado (idNav = ${scope.idNav}, title = "${scope.title}")`
          );
        }

        scopes.push(scope);
      }

      for await (const scope of scopes) {
        job.log(
          `[INFO] 📌 Processando serviços vinculados ao escopo (idNav = ${scope.idNav}, externalId = ${scope.externalId})...`
        );

        const filteredServices = netOfficeBusiness.itens.filter(
          (item) => item.pai !== '0' && item.pai === scope.externalId
        );
        job.log(`[INFO] 🔎 Serviços encontrados para o escopo: ${filteredServices.length}`);

        for await (const service of filteredServices) {
          job.log(
            `[INFO] 🛠️ Processando serviço (id = ${service.id}, title = "${service.produto}")...`
          );

          const netOfficeFilterTask = await this.netOfficeService.getTickets({
            canalAberturaId: service.id
          });

          if (!netOfficeFilterTask || netOfficeFilterTask.length === 0) {
            job.log(`[WARN] ⚠️ Nenhum task encontrado para o serviço (id = ${service.id})`);
            continue;
          }

          const task = netOfficeFilterTask[0];
          job.log(
            `[INFO] 📥 Task encontrada (externalId = ${task.id}, assunto = "${task.assunto}")`
          );

          const createdDate = task.data_criacao ? new Date(task.data_criacao) : new Date();
          const updatedDate = task.data_update ? new Date(task.data_update) : createdDate;
          const parsedDate = task.data_desejada ? new Date(task.data_desejada) : null;
          const estimatedAt = !parsedDate || Number.isNaN(parsedDate.getTime()) ? null : parsedDate;

          const institutionTitle = task.fluxo_titulo;
          const institution = institutionTitle
            ? await this.institutionsRepository.findOrCreateInstitutionByTitle(institutionTitle)
            : null;

          const taskStatus = await this.getTaskStatus(task.campos_adicionais[2000]);
          const assignedTo = await this.usersRepository.findOrCreateA2UserByEmail(
            task.operador,
            task.operador_nome
          );

          const projectStatus = task.fluxo_etapa_titulo
            ? await this.searchProjectStatus(task.fluxo_etapa_titulo)
            : EProjectStatus.OPENING;

          const taskAlreadyExists = await this.taskRepository.findByExternalId(task.id);

          if (!taskAlreadyExists) {
            job.log(
              `[INFO] 🏗️ Criando nova task (externalId = ${task.id}, assunto = "${task.assunto}")...`
            );
            await this.taskRepository.create({
              title: task.assunto,
              description: removeAllTags(task.descricao),
              externalId: task.id,
              status: taskStatus,
              scopeId: scope.id,
              estimatedAt,
              operationalTicket: task.id,
              institutionId: institution ? institution.id : null,
              assignedTo: assignedTo.id,
              protocol: task.protocolo,
              protocoled: createdDate,
              stepFlow: projectStatus,
              serviceTitle: task.campos_adicionais['1243'],
              serviceCity: task.campos_adicionais['80'],
              serviceUF: task.campos_adicionais['1244'],
              createdAt: createdDate,
              updatedAt: updatedDate
            });
            job.log(
              `[SUCCESS] ✅ Task criada com sucesso (externalId = ${task.id}, assunto = "${task.assunto}")`
            );
          } else {
            job.log(
              `[WARN] ⚠️ Task já existente (externalId = ${task.id}), nenhuma ação necessária.`
            );
          }

          await this.updatedProjectStatus(scope.id);
          job.log(
            `[SUCCESS] 🔄 Status do projeto atualizado para o escopo (idNav = ${scope.idNav})`
          );
        }
      }
    }

    job.log(
      `[SUCCESS] 🎉 Finalizado processo de criação de projeto, escopos e tarefas para taskId = ${taskId}`
    );
    return this.taskRepository.findByExternalId(taskId);
  }

  async updatedProjectStatus(scopeId: number) {
    const scope = await this.scopeRepository.findById(scopeId);
    const scopes = await this.scopeRepository.findAllByProject(scope.projectId);

    const taskAllStatusOpen = scopes.every((scope) =>
      scope.tasks.every((task) => task.status === TaskStatuses.OPEN)
    );

    const taskAllStatusCompleted = scopes.every((scope) =>
      scope.tasks.every((task) => task.status === TaskStatuses.COMPLETED)
    );

    const tasksSomeStatusInProgress = scopes.some((scope) =>
      scope.tasks.some(
        (task) => task.status !== TaskStatuses.OPEN && task.status !== TaskStatuses.COMPLETED
      )
    );

    let projectStatus: EProjectStatus = EProjectStatus.OPENING;

    if (tasksSomeStatusInProgress) {
      projectStatus = EProjectStatus.ELABORATION;
    }

    if (taskAllStatusOpen) {
      projectStatus = EProjectStatus.OPENING;
    }

    if (taskAllStatusCompleted) {
      projectStatus = EProjectStatus.CONCLUSION;
    }

    if (scope.project.status !== projectStatus) {
      await this.projectRepository.update(scope.project.idNav, { status: projectStatus });
    }
  }

  getTaskStatus(statusNetOffice: string): TaskStatuses {
    let taskStatus: TaskStatuses = TaskStatuses.OPEN;

    if (statusNetOffice === 'Em Andamento') {
      taskStatus = TaskStatuses.IN_PROGRESS;
    }

    if (statusNetOffice === 'Indeferido') {
      taskStatus = TaskStatuses.REJECTED;
    }

    if (statusNetOffice === 'Concluído') {
      taskStatus = TaskStatuses.COMPLETED;
    }

    if (statusNetOffice === 'Suspenso') {
      taskStatus = TaskStatuses.SUSPENDED;
    }

    if (statusNetOffice === 'Cancelado') {
      taskStatus = TaskStatuses.CLOSED;
    }

    return taskStatus;
  }

  async searchProjectStatus(statusNetOffice: string): Promise<EProjectStatus> {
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
