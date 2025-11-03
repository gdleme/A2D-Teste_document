import fileDownload from 'js-file-download';

import { api } from './api';

import type { User, UserBulk, UserReport } from '@/schemas';

interface IUsersParams {
  per: string;
  name: string;
  page: string;
  include?: string;
  companyId?: string;
}

export async function getUsers(params?: Partial<IUsersParams>): Promise<User[]> {
  const response = await api.get<User[]>('/users', {
    params: {
      name: params?.name || '',
      page: params?.page || 1,
      per: params?.per || 9999,
      include: params?.include,
      companyId: params?.companyId
    }
  });
  const role = {
    ADMIN: 'Administrador(a)',
    COWORKER: 'Colaborador(a)',
    MANAGER: 'Gerente',
    VISITOR: 'Visitante',
    OWNER: 'Proprietário(a)'
  };

  return response.data?.map((user) => ({ ...user, role: role[user.role] as User['role'] }));
}

export async function getUser(id: string, params?: Record<string, any>): Promise<User> {
  const response = await api.get(`/users/${id}`, { params });

  return response.data;
}

export interface ICreateUser {
  name: string;
  email: string;
  companyId?: string;
  projectIds?: string[];
  role: 'ADMIN' | 'OWNER' | 'VISITOR';
  projectRole?: 'ADMIN' | 'OWNER' | 'VISITOR';
}

export const createUser = async (data: ICreateUser) => {
  try {
    const response = await api.post('/users', data);

    return response.data;
  } catch (error) {
    switch (error.response?.status) {
      case 400:
        throw new Error('Usuário já foi cadastrado.');
      case 409:
        throw new Error('O cliente selecionado não possui Governança.');
      default:
        throw new Error('Desculpe, ocorreu um erro ao tentar cadastrar o usuário.');
    }
  }
};

export interface IUpdateUser {
  id: string;
  name: string;
  email: string;
  role: string;
  companyId?: string;
  projects?: { projectId: string; projectRole: string }[];
}

export const updateUser = async (data: IUpdateUser) => {
  try {
    const response = await api.put(`/users/${data.id}`, data);

    return response.data;
  } catch (error) {
    switch (error.response?.status) {
      case 404:
        throw new Error('Usuário não cadastrado.');
      default:
        throw new Error('Desculpe, ocorreu um erro ao tentar editar o usuário.');
    }
  }
};

export const deleteUser = async (id: string) => {
  try {
    await api.delete(`/users/${id}`);
  } catch (error) {
    switch (error.response?.status) {
      case 404:
        throw new Error('Usuário não cadastrado.');
      default:
        throw new Error('Desculpe, ocorreu um erro ao tentar deletar o usuário.');
    }
  }
};

export const bulkCreateUsers = async (file: Blob): Promise<UserBulk> => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/users/bulk-create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  } catch (error) {
    throw new Error(`Falha na criação em massa de usuários: ${error.message}`);
  }
};

export const generateCsv = async (name: string) => {
  const response = await api.get('/users/generate-csv', { responseType: 'blob' });
  fileDownload(response.data, `${name}.csv`);
};

export interface ISendContact {
  name: string;
  email: string;
  message: string;
}

export const sendContact = async (data: ISendContact) => {
  return await api.post('/contact', data);
};

export const getUserReports = async () => {
  return api.get<UserReport[]>('/users/me/reports').then((res) => res.data);
};
