export interface Institution {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedInstitution {
  data: Institution[];
  count: number;
}
