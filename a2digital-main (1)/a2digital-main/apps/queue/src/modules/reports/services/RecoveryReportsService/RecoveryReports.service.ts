import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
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
import type { IRecoveryReportsService } from './IRecoveryReports.service';

dayjs.extend(utc);
dayjs.extend(timezone);

@Injectable()
export class RecoveryReportsService implements IRecoveryReportsService {
  constructor(
    @Inject(IReportsRepositoryToken)
    private readonly reportsRepository: IReportsRepository,

    @InjectQueue(ProcessReportProcessorQueueName)
    private readonly processReportProcessor: Queue
  ) {}

  public async execute(
    job: IRecoveryReportsService.Params
  ): Promise<IRecoveryReportsService.Result> {
    const now = dayjs()
      .tz(process.env.TZ ?? 'America/Sao_Paulo')
      .second(0)
      .millisecond(0);

    job.log(`🔄 Iniciando recuperação de relatórios travados às ${now.toISOString()}`);

    const stuckReports = await this.reportsRepository.findStuckReports(now.toDate());

    job.log(`📋 Relatórios travados encontrados: ${stuckReports.length}`);

    for (const report of stuckReports) {
      try {
        if (report.status === 'PROCESSING') {
          await this.reportsRepository.update({ id: report.id, status: ReportStatus.PENDING });
          job.log(`⚠️ Relatório ID ${report.id} estava em PROCESSING e foi resetado para PENDING`);
        }

        const nextRunDate = calculateNextRunDate(report.scheduling, now);
        if (nextRunDate) {
          await this.reportsRepository.update({
            id: report.id,
            scheduling: { ...report.scheduling, NEXT_RUN_DATE: nextRunDate.toISOString() }
          });
          job.log(
            `📅 Próxima execução para o relatório ID ${report.id}: ${nextRunDate.toISOString()}`
          );
        }

        await this.processReportProcessor.add(ProcessReportProcessorQueueName, report, {
          attempts: 3,
          backoff: { type: 'exponential', delay: 10000 }
        });

        job.log(`🚀 Relatório ID ${report.id} pronto para reprocessamento\n \n`);
      } catch (error) {
        job.log(`❌ Erro ao processar relatório ID ${report.id}: ${(error as Error).message}`);

        throw new Error((error as Error).message);
      }
    }

    job.log('✅ Finalizada recuperação de relatórios travados');

    const reportsEndDate = await this.reportsRepository.findAllEndStartDate();

    job.log(`📋 Relatórios com data de fim encontrados: ${reportsEndDate.length}`);

    for await (const report of reportsEndDate) {
      const endDate = dayjs(report.scheduling.END_DATE).tz(process.env.TZ ?? 'America/Sao_Paulo');

      if (dayjs().isSame(endDate, 'day') || dayjs().isAfter(endDate)) {
        await this.reportsRepository.update({ id: report.id, status: ReportStatus.FINISHED });
        job.log(`✅ Relatório ID ${report.id} finalizado (data de hoje ou já passou)`);
      }
    }

    job.log('✅ Finalizada relatórios com data de fim');
  }
}
