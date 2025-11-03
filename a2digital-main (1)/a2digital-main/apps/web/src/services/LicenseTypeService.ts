import type {
  CreateLicenseType,
  FindAllLicenseType,
  LicenseType,
  PaginatedLicenseType,
  UpdateLicenseType
} from '@/schemas/LicenseType';
import { api } from './api';

export class LicenseTypeService {
  public async create(payload: CreateLicenseType) {
    return api.post('/licenses', payload);
  }

  public async findAll(payload: FindAllLicenseType) {
    const params = new URLSearchParams();

    params.append('page', payload.page.toString());
    params.append('per', payload.limit.toString());
    if (payload.title) {
      params.append('title', payload.title);
    }

    const response = await api.get<PaginatedLicenseType>('/licenses?' + params.toString());

    return response.data;
  }

  public async findById(id: string) {
    const response = await api.get<LicenseType>(`/licenses/${id}`);

    return response.data;
  }

  public async update({ id, ...payload }: UpdateLicenseType) {
    return api.put(`/licenses/${id}`, payload);
  }

  public async delete(id: string) {
    return api.delete(`/licenses/${id}`);
  }

  async bulkCreate(file: File) {
    const response = await api.postForm('/licenses/bulk-create', { file });

    return response.data;
  }
}
