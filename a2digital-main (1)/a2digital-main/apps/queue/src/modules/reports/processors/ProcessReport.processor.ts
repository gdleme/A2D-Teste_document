import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import type { Report } from '../entities/Report.entity';
import {
  type IGenerateReportService,
  IGenerateReportServiceToken
} from '../services/GenerateReportService';

export const ProcessReportProcessorQueueName = 'ProcessReportProcessor';

@Processor(ProcessReportProcessorQueueName)
export class ProcessReportProcessor extends WorkerHost {
  constructor(
    @Inject(IGenerateReportServiceToken)
    private readonly generateReportService: IGenerateReportService
  ) {
    super();
  }
  public async process(job: Job): Promise<any> {
    const report = job.data as Report;

    return this.generateReportService.execute({ report }, job);
  }
}
