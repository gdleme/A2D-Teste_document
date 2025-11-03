import type { Job } from 'bullmq';
import type { TaskPendency } from 'database';

export interface IPendencyNetOfficeService {
  createPendency(
    params: IPendencyNetOfficeService.Params,
    job: Job
  ): Promise<IPendencyNetOfficeService.Result>;
  updatePendency(
    params: IPendencyNetOfficeService.Params,
    job: Job
  ): Promise<IPendencyNetOfficeService.Result>;
}

export namespace IPendencyNetOfficeService {
  export type Params = {
    id: string;
    file: string;
    data: string;
    secao: string;
    secao_id: string;
    board_step: string;
    secao_pai_id: string;
    board_position: string;
    funcionarios_id: string;
    status: string;
    json_data: string;
    ca_525: string;
    ca_526: string;
    ca_527: string;
    ca_1750: string;
    ca_1756: string;
    ca_1872: string;
    ca_1873: string;
    ca_1983: string;
    ca_2006: string;
  };

  export type Result = TaskPendency;
}
