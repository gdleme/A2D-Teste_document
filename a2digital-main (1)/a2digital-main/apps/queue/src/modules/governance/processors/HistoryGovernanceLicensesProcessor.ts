import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';

import type { IFindHistoryGovernanceLicensesService } from '../services/HistoryGovernanceLicense';

export const processHistoryGovernanceQueueName = 'ExpiredHistoryGovernanceLicense';

@Processor(processHistoryGovernanceQueueName)
export class HistoryGovernanceLicenseProcessor extends WorkerHost {
  constructor(
    @Inject('IFindHistoryGovernanceLicensesService')
    private readonly findHistoryGovernanceLicensesService: IFindHistoryGovernanceLicensesService
  ) {
    super();
  }

  async process(_job: Job): Promise<any> {
    return this.findHistoryGovernanceLicensesService.execute();
  }
}
