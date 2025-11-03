import { Injectable } from '@nestjs/common';
import { Inject } from '@nestjs/common';

import { InjectQueue } from '@nestjs/bullmq';
import type { Job, Queue } from 'bullmq';
import * as dayjs from 'dayjs';
import * as timezone from 'dayjs/plugin/timezone';
import * as utc from 'dayjs/plugin/utc';
import { ReportStatus } from '../../entities/Report.entity';
import { calculateNextRunDate } from '../../helpers/calculateNextRunDate';
import { ProcessReportProcessorQueueName } from '../../processors/ProcessReport.processor';
import {
  type IReportsRepository,
  IReportsRepositoryToken
} from '../../storage/repositories/ReportsRepository';
import type { ICheckPendingReportsService } from './ICheckPendingReports.service';

dayjs.extend(utc);
dayjs.extend(timezone);

@Injectable()
export class CheckPendingReportsService implements ICheckPendingReportsService {
  private readonly TOLERANCE_MINUTES = 10;

  constructor(
    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @InjectQueue(ProcessReportProcessorQueueName)
    private readonly processReportProcessor: Queue
  ) {}

  public async execute(job: Job): Promise<void> {
    const now = dayjs()
      .tz(process.env.TZ ?? 'America/Sao_Paulo')
      .second(0)
      .millisecond(0);
    job.log(`🔁 [INFO] Iniciando verificação de relatórios pendentes às ${now.toISOString()}`);

    const reports = await this.reportsRepository.findReportsToRun(now.toDate());
    job.log(`📋 [INFO] Relatórios encontrados: ${reports.length}`);

    const validReports = [];

    for (const report of reports) {
      const scheduling = report.scheduling;
      const hour = scheduling.HOUR ?? '08:00';
      const [targetHour, targetMinute] = hour.split(':').map(Number);

      // Monta o horário alvo com base no agendamento
      const targetTime = dayjs(now)
        .set('hour', targetHour)
        .set('minute', targetMinute)
        .set('second', 0)
        .set('millisecond', 0);

      // Calcula a diferença entre agora e o horário agendado
      const diffMinutes = Math.abs(now.diff(targetTime, 'minute'));
      job.log(
        `🕒 [DEBUG] Relatório ID ${report.id}: alvo=${targetTime.toISOString()} | diferença=${diffMinutes}min`
      );

      // Se estiver dentro da tolerância, o relatório pode ser executado
      if (diffMinutes <= this.TOLERANCE_MINUTES) {
        // Calcula e atualiza o próximo horário de execução
        const nextRun = calculateNextRunDate(scheduling, now);
        if (nextRun) {
          await this.reportsRepository.update({
            id: report.id,
            status: ReportStatus.PROCESSING,
            scheduling: { ...report.scheduling, NEXT_RUN_DATE: nextRun.toISOString() }
          });

          job.log(
            `⚙️ [INFO] Relatório ID ${report.id} atualizado para PROCESSING | próxima execução: ${nextRun.toISOString()}`
          );
        }

        job.log(`📨 [INFO] Relatório ID ${report.id} adicionado à fila para processamento`);

        this.processReportProcessor.add(ProcessReportProcessorQueueName, report, {
          attempts: 3,
          backoff: { type: 'exponential', delay: 10000 }
        });

        validReports.push(report);
      } else {
        job.log(
          `⏭️ [DEBUG] Relatório ID ${report.id} ignorado | fora da tolerância de ${this.TOLERANCE_MINUTES}min`
        );
      }
    }

    job.log(`✅ [SUCCESS] Relatórios enviados para execução: ${validReports.length}`);
    job.log('🔚 [INFO] Verificação concluída');
  }
}
