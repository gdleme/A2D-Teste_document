import type { Company } from 'database';

import type { Project } from '../entities/Project';

export type IProjectFormatter = {};

export namespace IProjectFormatter {
  export type FormatListParams = {
    projects: Array<Project>;
    companies: Array<Partial<Company>>;
  };

  export type Results = {
    id: string;
    name: string;
    projects: { id: string; title: string; status: string }[];
  };
}
