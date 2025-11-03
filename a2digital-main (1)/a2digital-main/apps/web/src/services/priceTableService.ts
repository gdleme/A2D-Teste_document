import type {
  IListPriceTables,
  IShowPriceTable,
  PriceTableBulk,
  UpdatePriceTable,
  UpdatePriceTableRequest
} from '@/schemas/PriceTable';
import fileDownload from 'js-file-download';
import { api } from './api';

export interface IPriceTableParams {
  createdAt?: Date;
  expiredAt?: Date;
  title?: string;
  document?: string;
  per?: string;
  page?: number;
}

interface BulkCreateParams {
  file: Blob;
  form: {
    companyId: string;
    expirationDate: string;
    publicationDate: string;
  };
}

export async function getPriceTables(params?: IPriceTableParams): Promise<IListPriceTables> {
  const { data } = await api.get<IListPriceTables>('/price-table/', { params });

  return data;
}

export async function getPriceTable(id: string): Promise<IShowPriceTable> {
  const { data } = await api.get(`/price-table/${id}`);

  return data;
}

export async function bulkCreatePriceTable({
  file,
  form
}: BulkCreateParams): Promise<PriceTableBulk> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    if (form.companyId) {
      formData.append('companyId', form.companyId);
      formData.append('expiredAt', form.expirationDate);
      formData.append('createdAt', form.publicationDate);
    }

    const response = await api.post('/price-table/bulk-create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  } catch (error) {
    throw new Error('Falha na criação da Tabela de preços: ' + error.message);
  }
}

export async function putPriceTable(
  id: string,
  params: UpdatePriceTableRequest
): Promise<UpdatePriceTable> {
  const { data } = await api.put(`/price-table/${id}`, { ...params });

  return data;
}

export async function deletePriceTable(id: string) {
  try {
    await api.delete('/price-table/' + id);
  } catch (error) {
    switch (error.response?.status) {
      case 404:
        throw new Error('Tabela de preço não encontrada.');
      default:
        throw new Error('Desculpe, ocorreu um erro ao tentar deletar a tabela de preço.');
    }
  }
}

export async function deletePriceTables(ids: string[]) {
  try {
    await api.delete('/price-table/bulk-remove', { data: { ids } });
  } catch (error) {
    throw new Error(
      'Desculpe, ocorreu um erro ao tentar deletar a tabela de preço: ' + error.message
    );
  }
}

export const getDownloadPriceTable = async (id: string, name: string) => {
  const response = await api.get(`/price-table/${id}/download`, { responseType: 'blob' });

  fileDownload(
    response.data,
    `${name}-price-table-${new Date().toLocaleString().replace(/, /g, '_')}.xlsx`
  );
};
