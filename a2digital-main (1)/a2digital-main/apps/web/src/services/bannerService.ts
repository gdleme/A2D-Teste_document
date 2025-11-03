import type { Banner, IListBanners } from '@/schemas/Banner';
import { api } from './api';

async function createBanner(data: FormData): Promise<Banner> {
  try {
    const response = await api.post('/banners', data);

    return response.data;
  } catch {
    throw new Error('Desculpe, ocorreu um erro ao cadastrar o marketing.');
  }
}

export interface IBannersParams {
  title?: string;
  publishedAt?: Date;
  unpublishedAt?: Date;
  per?: string;
  page?: number;
}

async function getBanners(params?: IBannersParams): Promise<IListBanners> {
  const { data } = await api.get<IListBanners>('/banners', { params });

  return data;
}

async function getBanner(id: string): Promise<Banner> {
  const response = await api.get('/banners/' + id);

  return response.data;
}

export type IUpdateBanner = {
  id: string;
  alt: string;
  publishedAt: Date;
  unpublishedAt: Date;
};

async function updateBanner(data: IUpdateBanner): Promise<Banner> {
  try {
    const response = await api.put(`/banners/${data.id}`, data);

    return response.data;
  } catch {
    throw new Error('Desculpe, ocorreu um erro ao editar marketing.');
  }
}

async function deleteBanner(id: string) {
  try {
    await api.delete('/banners/' + id);
  } catch {
    throw new Error('Desculpe, ocorreu um erro ao deletar marketing.');
  }
}

async function deleteBanners(ids: string[]) {
  try {
    await api.delete('/banners/bulk-remove', { data: { ids } });
  } catch (error) {
    throw new Error('Desculpe, ocorreu um erro ao tentar deletar os banners: ' + error.message);
  }
}

async function getBannersToDate(): Promise<Banner[]> {
  const response = await api.get<Banner[]>('/banners/available');

  return response.data;
}

export const bannerService = {
  createBanner,
  getBanners,
  deleteBanner,
  updateBanner,
  getBanner,
  deleteBanners,
  getBannersToDate
};
