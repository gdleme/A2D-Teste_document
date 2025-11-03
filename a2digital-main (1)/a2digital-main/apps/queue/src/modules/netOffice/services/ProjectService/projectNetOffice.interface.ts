import type { Job } from 'bullmq';
import type { Project } from 'src/modules/projects/entities/Project';

export interface IProjectNetOfficeService {
  createProject(
    params: IProjectNetOfficeService.Params,
    job: Job
  ): Promise<IProjectNetOfficeService.Result>;
  updateProject(
    params: IProjectNetOfficeService.Params,
    job: Job
  ): Promise<IProjectNetOfficeService.Result>;

  findByExternalIdOrCreateIfNotExists(projectId: string): Promise<Project>;
}

export namespace IProjectNetOfficeService {
  export interface Params {
    id: number;
    code: string;
    name: string;
    netsuiteId: number;
    customer: Customer;
  }

  export interface Customer {
    id: number;
    companyName: string;
    taxid: string;
    type: string;
    address: Address;
    gedCode: string;
    squad: string;
    cutOffDay: number;
    payingSource: number;
    headOfficeId: number;
    netsuiteId: number;
  }

  interface Address {
    city: string;
    state: string;
    number: string;
    address: string;
    district: string;
    complement: string;
    postalCode: string;
  }

  export type Result = Project;
}
