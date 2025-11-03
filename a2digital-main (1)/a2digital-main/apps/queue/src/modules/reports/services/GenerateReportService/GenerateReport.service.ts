import { type IReportService, IReportServiceToken } from '@a2digital/reports';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { render } from '@react-email/render';

import type { Job } from 'bullmq';
import { ProjectStatus, type Task, TaskStatuses } from 'database';
import { endOfYear, format, startOfYear } from 'date-fns';
import { MailService } from 'mail';
import type { Company } from 'src/modules/companies/entities/Company.entity';
import type { ICompaniesRepository } from 'src/modules/companies/repositories/CompaniesRepository/ICompanies.repository';
import type { Project } from 'src/modules/projects/entities/Project';
import type { ITaskRepository } from 'src/modules/tasks/repositories/TasksRepository/ITaskRepository';
import { StorageService } from 'storage';
import { ReportsTemplate } from 'transactional';
import {
  type IReportsRepository,
  IReportsRepositoryToken
} from '../../storage/repositories/ReportsRepository';
import type { IGenerateReportService } from './IGenerateReport.service';

@Injectable()
export class GenerateReportService implements IGenerateReportService {
  constructor(
    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @Inject(IReportServiceToken)
    private readonly reportService: IReportService,

    @Inject('ICompaniesRepository')
    private readonly companiesRepository: ICompaniesRepository,

    @Inject('ITaskRepository')
    private readonly tasksRepository: ITaskRepository,

    @Inject(MailService)
    private readonly mailService: MailService,

    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async execute(params: IGenerateReportService.Params, job: Job): Promise<void> {
    job.log(`🔁 [INFO] Iniciando geração do relatório ID: ${params.report.id}`);

    const report = await this.reportsRepository.findById(params.report.id);
    const content = { DAILY: 'Diario', WEEKLY: 'Semanal', MONTHLY: 'Mensal', YEARLY: 'Anual' };

    if (!report) {
      job.log(`⚠️ [WARN] Relatório com ID ${params.report.id} não encontrado`);

      throw new NotFoundException(`Report with id = ${params.report.id} not found`);
    }

    const companiesWithProjects = await this.companiesRepository.findAllWithProjects(
      report.filters
    );

    job.log(
      `✅ [SUCCESS] Relatório carregado com sucesso com ${companiesWithProjects.length} empresas`
    );

    const attachments = [];

    if (report.scheduling.TYPE === 'XLSX|CSV') {
      job.log('📋 [INFO] Gerando relatório em XLSX e CSV...');
      const dataCSV = this.formatterCSV(companiesWithProjects);

      const reportCSV = await this.reportService.generateReportToCSV({ data: dataCSV });

      const dataXLSX = this.formatterXLSX(companiesWithProjects);
      const reportXLSX = await this.reportService.generateReportToXLSX({ data: dataXLSX });

      attachments.push({
        type: 'text/csv',
        name: report.scheduling['NAME'] + '.csv',
        content: reportCSV.buffer.toString('base64')
      });

      attachments.push({
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        name: report.scheduling['NAME'] + '.xlsx',
        content: reportXLSX.buffer.toString('base64')
      });

      job.log('✅ [SUCCESS] Relatório CSV gerado com sucesso');
    }

    if (report.scheduling.TYPE === 'PDF') {
      job.log('📋 [INFO] Gerando relatório em PDF...');
      for await (const companiesWithProject of companiesWithProjects) {
        for await (const project of companiesWithProject.projects) {
          const formattedData = await this.formatterViewPDF(project, job);

          const reportPDF = await this.reportService.generateReportToPDF({
            data: formattedData,
            type: 'VIEW'
          });

          attachments.push({
            type: 'application/pdf',
            name: project.title + '.pdf',
            content: Buffer.from(reportPDF.buffer).toString('base64')
          });
        }
      }
    }

    if (report.scheduling.TYPE === 'PDF|DASHBOARD') {
      job.log('📋 [INFO] Gerando relatório em PDF...');

      const formattedData = await this.formatterDashboardPDF(companiesWithProjects);

      const reportPDF = await this.reportService.generateReportToPDF({
        data: formattedData,
        type: 'DASHBOARD'
      });

      attachments.push({
        type: 'application/pdf',
        name: report.scheduling['NAME'] + '.pdf',
        content: Buffer.from(reportPDF.buffer).toString('base64')
      });
    }
    for await (const email of report.emails) {
      job.log(`📧 [EMAIL] Enviando e-mail para: ${email}`);

      const html = await render(ReportsTemplate({ name: email, message: report?.message || '' }), {
        pretty: true
      });

      await this.mailService.send({
        to: [{ email: email, type: 'to' }],
        subject: 'Relatório ' + content[report.scheduling.RECURRING],
        attachments: attachments,
        html: html
      });

      job.log(`✅ [SUCCESS] E-mail enviado para: ${email}`);

      await this.reportsRepository.update({
        id: report.id,
        status: 'PENDING'
      });

      job.log(`🔁 [INFO] Status do relatório ID ${report.id} atualizado para PENDING`);
    }

    job.log(`✅ [SUCCESS] Execução finalizada para o relatório ID: ${report.id}`);
  }

  private get getTaskStatus() {
    return {
      OPEN: 'A Iniciar',
      IN_PROGRESS: 'Em Andamento',
      REJECTED: 'Indeferido',
      WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
      COMPLETED: 'Concluído',
      SUSPENDED: 'Suspenso',
      CLOSED: 'Cancelado',
      ELABORATION: 'Em Andamento',
      OPENING: 'A Iniciar',
      CONCLUSION: 'Concluído'
    };
  }

  private formatterCSV(companiesWithProjects: Partial<Company>[]) {
    const statusMap = {
      OPEN: 'A Iniciar',
      IN_PROGRESS: 'Em Andamento',
      REJECTED: 'Indeferido',
      WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
      COMPLETED: 'Concluído',
      SUSPENDED: 'Suspenso',
      CLOSED: 'Cancelado',
      ELABORATION: 'Em Andamento',
      OPENING: 'A Iniciar',
      CONCLUSION: 'Concluído'
    };

    return companiesWithProjects.flatMap((company) =>
      company.projects.flatMap((project) =>
        project.scopes.flatMap((scope) =>
          scope.tasks.map((task) => ({
            'Fonte Pagadora': company.name,
            Projeto: project.title,
            Pacote: scope.title,
            Serviço: task.title,
            'N° da Proposta': project.projectCommercials?.at(0)?.dealQuote?.externalId,
            Status: statusMap[project.status],
            Observação: task.taskPendencies?.at(0)?.title,
            // 'Status Faturamento': 'FATURADO',
            'Saldo a faturar': `${this.currencyFormatter(Number(task?.billing?.pendingBilling || 0))}`,
            // Pagamento: 'R$ 0,00',
            Squad: project.squad?.name,
            'Líder de projeto': project.squad?.leader,
            Estado: task.serviceUF,
            Município: task.serviceCity,
            'N° do protocolo': task.taskPendencies?.at(0)?.protocol?.code,
            'Forma de pagamento': project.paymentMethod?.title,
            'Data da Compra': format(new Date(), 'dd/MM/yyyy')
            // 'Saldo em aberto': 'R$ 0,00'
          }))
        )
      )
    );
  }

  private async formatterViewPDF(project: Partial<Project>, job: Job) {
    job.log(
      `🟡 [PDF] Iniciando formatação do relatório para o projeto "${project.title}" (id=${project.id})`
    );

    const currentDate = new Date();
    const endAt = endOfYear(currentDate);
    const startAt = startOfYear(currentDate);

    job.log(
      `📅 [FILTER] Coletando tasks do período ${format(startAt, 'dd/MM/yyyy')} até ${format(endAt, 'dd/MM/yyyy')}`
    );
    const tasksByDate = await this.tasksRepository.findByProjectIdAndFilters({
      endAt: endAt,
      startAt: startAt,
      projectId: project.id
    });

    job.log(`✅ [FILTER] Encontradas ${tasksByDate.length} tasks no período`);

    // --- Contagens de status ---
    job.log('📊 [STATUS] Calculando quantidade de tasks por status');
    const open = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'OPEN').length,
      0
    );
    const inProgress = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'IN_PROGRESS').length,
      0
    );

    const rejected = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'REJECTED').length,
      0
    );

    const waitingForCustomer = project.scopes.reduce(
      (acc, scope) =>
        acc + scope.tasks.filter((task) => task.status === 'WAITING_FOR_CUSTOMER').length,
      0
    );

    const completed = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'COMPLETED').length,
      0
    );

    const suspended = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'SUSPENDED').length,
      0
    );

    const closed = project.scopes.reduce(
      (acc, scope) => acc + scope.tasks.filter((task) => task.status === 'CLOSED').length,
      0
    );

    const totalTasks =
      open + inProgress + waitingForCustomer + rejected + completed + suspended + closed;
    job.log(
      `📌 [STATUS] Totais -> Open=${open}, InProgress=${inProgress}, Waiting=${waitingForCustomer}, Rejected=${rejected}, Completed=${completed}, Suspended=${suspended}, Closed=${closed} (Total=${totalTasks})`
    );

    const countTasksByServiceUF = (tasks: Partial<Task>[]) => {
      const counts = tasks.reduce(
        (acc, task) => {
          const uf = task.serviceUF || 'N/A';
          acc[uf] = (acc[uf] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return Object.entries(counts)
        .map(([id, value]) => ({ id, value }))
        .sort((a, b) => a.id.localeCompare(b.id));
    };

    const countTasksByStatus = (tasks: Partial<Task>[]) => {
      return tasks.reduce(
        (acc, task) => {
          const key = Object.entries(TaskStatuses).find(([_, value]) => value === task.status)?.[0];
          if (key) acc[key] = (acc[key] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );
    };

    const buildStatusWithPercentage = (tasks: Partial<Task>[]) => {
      const counts = countTasksByStatus(tasks);
      const total = tasks.length;
      return {
        ...Object.fromEntries(
          Object.keys(TaskStatuses).map((key) => [key.toLowerCase(), counts[key] || 0])
        ),
        total_tasks: total
      };
    };

    const tasksByDateResult: any = buildStatusWithPercentage(tasksByDate);

    const tasks = project.scopes.flatMap((scope) => scope.tasks);

    // --- Comercial ---
    job.log('💼 [COMMERCIAL] Processando dados comerciais');

    const commercialData = [];
    for await (const commercial of project.projectCommercials || []) {
      commercialData.push({
        name: commercial.owner.name,
        email: commercial.owner.email,
        proposal: commercial.dealQuote.externalId,
        document: commercial.dealQuote.documentUrl,
        approvedAt: format(new Date(commercial.dealQuote.approvedAt), 'dd/MM/yyyy'),
        totalValue: `${this.currencyFormatter(Number(commercial.dealQuote.totalValue || 0))}`
      });
    }
    job.log(`✅ [COMMERCIAL] Processados ${commercialData.length} registros comerciais`);

    // --- Operacional ---
    job.log('🛠️ [OPERATIONAL] Processando dados operacionais');
    const operationalData = [];
    for await (const scope of project.scopes) {
      const tasks = [];

      for await (const task of scope.tasks) {
        const pendencies = [];
        for await (const taskPendency of task.taskPendencies) {
          let documentUrl = '';
          const taskDocument = task.taskDocuments.find((item) => item.title === taskPendency.idNav);
          if (taskDocument) {
            const fullPath = taskDocument.document.url;

            const containerName = fullPath.substring(0, fullPath.lastIndexOf('/'));
            const fileName = fullPath.substring(fullPath.lastIndexOf('/') + 1);

            const url = await this.storageService.generateTemporaryUrl(fileName, containerName);

            if (url) documentUrl = url;
          }

          pendencies.push({
            title: taskPendency.title,
            protocol: taskPendency.protocol?.code,
            approvalDate: format(new Date(taskPendency.createdAt), 'dd/MM/yyyy'),
            status: (this.getTaskStatus[taskPendency.status] || 'N/A') as string,
            document: documentUrl
          });
        }
        tasks.push({ title: task.title, pendencies: pendencies });
      }
      operationalData.push({ title: scope.title, tasks: tasks });
    }
    job.log(`✅ [OPERATIONAL] Processados ${operationalData.length} escopos`);

    job.log(`🎉 [PDF] Dados formatados com sucesso para o projeto "${project.title}"`);

    const data = {
      totalTasks: totalTasks,
      projectTitle: project.title,
      createdAt: format(new Date(), 'dd/MM/yyyy'),
      commercialTicket: project.comercialTicketNumber,
      graphicTasks: [open, inProgress, waitingForCustomer, rejected, completed, suspended, closed],
      graphicTasksPeriod: [
        tasksByDateResult.open || 0,
        tasksByDateResult.in_progress || 0,
        tasksByDateResult.waiting_for_customer || 0,
        tasksByDateResult.rejected || 0,
        tasksByDateResult.completed || 0,
        tasksByDateResult.suspended || 0,
        tasksByDateResult.closed || 0
      ],
      graphicTasksServiceUF: countTasksByServiceUF(tasks),
      commercialData: commercialData,
      operationalData: operationalData,
      financeData: [],
      noteDebitData: []
    };

    job.log(`Data formatada: ${JSON.stringify(data, null, 2)}`);

    return data;
  }

  private async formatterDashboardPDF(companiesWithProjects: Partial<Company>[]) {
    const currentDate = new Date();
    const endAt = endOfYear(currentDate);
    const startAt = startOfYear(currentDate);

    const projects = companiesWithProjects.flatMap((company) => company.projects);

    const [tasks, tasksByDate] = await Promise.all([
      this.tasksRepository.findByProjectIdAndFilters({
        projectIds: projects.map((project) => project.id)
      }),
      this.tasksRepository.findByProjectIdAndFilters({
        endAt: endAt,
        startAt: startAt,
        projectIds: projects.map((project) => project.id)
      })
    ]);

    const { open, inProgress, completed } = projects.reduce(
      (acc, project) => {
        switch (project.status) {
          case ProjectStatus.OPENING:
            acc.open++;
            break;
          case ProjectStatus.ELABORATION:
            acc.inProgress++;
            break;
          case ProjectStatus.CONCLUSION:
            acc.completed++;
            break;
        }
        return acc;
      },
      { open: 0, inProgress: 0, completed: 0 }
    );

    const countTasksByStatus = (tasks: Partial<Task>[]) => {
      return tasks.reduce(
        (acc, task) => {
          const key = Object.entries(TaskStatuses).find(([_, value]) => value === task.status)?.[0];
          if (key) acc[key] = (acc[key] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );
    };

    const buildStatus: any = (tasks: Partial<Task>[]) => {
      const counts = countTasksByStatus(tasks);
      const total = tasks.length;
      return {
        ...Object.fromEntries(
          Object.keys(TaskStatuses).map((key) => [key.toLowerCase(), counts[key] || 0])
        ),
        totalTasks: total
      };
    };

    const countTasksByServiceUF = (tasks: Partial<Task>[]) => {
      const counts = tasks.reduce(
        (acc, task) => {
          const uf = task.serviceUF || 'N/A';
          acc[uf] = (acc[uf] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      );

      return Object.entries(counts)
        .map(([id, value]) => ({ id, value }))
        .sort((a, b) => a.id.localeCompare(b.id));
    };

    const tasksStatus = buildStatus(tasks);
    const tasksStatusByDate = buildStatus(tasksByDate);

    return {
      totalProjects: projects.length,
      totalTasks: tasksStatus.totalTasks || 0,
      createdAt: format(new Date(), 'dd/MM/yyyy'),
      totalCompanies: companiesWithProjects.length,
      graphicTasks: [
        tasksStatus.open || 0,
        tasksStatus.in_progress || 0,
        tasksStatus.waiting_for_customer || 0,
        tasksStatus.rejected || 0,
        tasksStatus.completed || 0,
        tasksStatus.suspended || 0,
        tasksStatus.closed || 0
      ],
      graphicTasksPeriod: [
        tasksStatusByDate.open || 0,
        tasksStatusByDate.in_progress || 0,
        tasksStatusByDate.waiting_for_customer || 0,
        tasksStatusByDate.rejected || 0,
        tasksStatusByDate.completed || 0,
        tasksStatusByDate.suspended || 0,
        tasksStatusByDate.closed || 0
      ],
      projectStatus: { open, inProgress, completed },
      graphicTasksServiceUF: countTasksByServiceUF(tasks)
    };
  }

  private currencyFormatter = (currency: number) => {
    return currency.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  private formatterXLSX(companiesWithProjects: Partial<Company>[]) {
    const statusMap = {
      OPEN: 'A Iniciar',
      IN_PROGRESS: 'Em Andamento',
      REJECTED: 'Indeferido',
      WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
      COMPLETED: 'Concluído',
      SUSPENDED: 'Suspenso',
      CLOSED: 'Cancelado',
      ELABORATION: 'Em Andamento',
      OPENING: 'A Iniciar',
      CONCLUSION: 'Concluído'
    };

    const dataXlsx = [
      {
        sheet: 'Projetos',
        columns: [
          { label: 'Fonte Pagadora', value: 'company_name' },
          { label: 'Projeto', value: 'project_title' },
          { label: 'Pacote', value: 'scope_title' },
          { label: 'Serviços', value: 'task_title' },
          { label: 'N° da Proposta', value: 'proposal_number' },
          { label: 'Status', value: 'status' },
          { label: 'Observação', value: 'observations' },
          // { label: 'Status Faturamento', value: 'billing_status' },
          { label: 'Saldo a faturar', value: 'billing_balance' },
          // { label: 'Pagamento', value: 'payment' },
          { label: 'Squad', value: 'squad_name' },
          { label: 'Líder de projeto', value: 'squad_leader' },
          { label: 'Estado', value: 'state' },
          { label: 'Município', value: 'city' },
          { label: 'N° do protocolo', value: 'protocol' },
          { label: 'Forma de pagamento', value: 'payment_method' },
          { label: 'Data da Compra', value: 'created_at', format: 'd-mmm-yy' }
          // { label: 'Saldo em aberto', value: 'Saldo em aberto' }
        ],
        content: companiesWithProjects.flatMap((company) =>
          company.projects.flatMap((project) =>
            project.scopes.flatMap((scope) =>
              scope.tasks.map((task) => ({
                company_name: company.name,
                project_title: project.title,
                scope_title: scope.title,
                task_title: task.title,
                proposal_number: project.projectCommercials?.at(0)?.dealQuote?.externalId,
                status: statusMap[project.status],
                observations: task.taskPendencies?.at(0)?.title,
                // billing_status: 'FATURADO',
                billing_balance: `${this.currencyFormatter(Number(task?.billing?.pendingBilling || 0))}`,
                // payment: 'R$ 0,00',
                squad_name: project?.squad?.name,
                squad_leader: project.squad?.leader,
                state: task.serviceUF,
                city: task.serviceCity,
                protocol: task.protocol,
                payment_method: project.paymentMethod?.title,
                created_at: format(new Date(), 'dd/MM/yyyy')
                // open_balance: 'R$ 0,00'
              }))
            )
          )
        )
      }
    ];

    return dataXlsx;
  }
}
