import type { PaginatedInstitution } from '@/schemas/Institution';
import { api } from '@/services/api';

export class InstitutionService {
  public async findAll(page: number, limit: number): Promise<PaginatedInstitution> {
    const response = await api.get<PaginatedInstitution>(
      `/institutions?page=${page}&limit=${limit}`
    );

    if (response?.status === 200 && response?.data?.data) {
      response.data.data = response.data.data.sort((a, b) => a.title.localeCompare(b.title));

      return response.data;
    }

    return { data: [], count: 0 };
  }
}
