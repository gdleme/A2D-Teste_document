import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { queryClient } from '@/providers';
import type { Project, ProjectDashboard, UserProject } from '@/schemas';
import {
  type IDeleteUserProject,
  type IGetPaymentMethods,
  type IGetProjectByIdDashboard,
  type IGetProtocols,
  type IGetSquads,
  type IProjectsParams,
  type IUpdateUserProject,
  deleteDocumentProject,
  deleteUserProject,
  deleteUserProjectRole,
  downloadDocumentProject,
  getPaymentMethods,
  getProject,
  getProjectByIdDashboard,
  getProjectByIdReports,
  getProjectByIdUsers,
  getProjectRoles,
  getProjects,
  getProtocols,
  getSquads,
  shareProjectByUserEmail,
  updateUserProject,
  uploadDocumentProject
} from '@/services/projectService';
import { sendEmail } from '@/services/sendEmailService';
import { useEffect, useState } from 'react';

export const useProjects = (payload?: Partial<IProjectsParams>) => {
  const { data, isSuccess, isLoading, error } = useQuery({
    queryKey: ['projects', { ...payload, per: 99999 }],
    queryFn: () => getProjects({ ...payload, per: 99999 })
  });

  return { projects: isSuccess ? data : [], isLoading, error };
};

export const useProject = (id: string, onSuccess?: (value: Project) => void) => {
  return useQuery({
    enabled: Boolean(id),
    queryKey: ['projects', id],
    queryFn: () => getProject(id),
    onSuccess: (data) => onSuccess?.(data)
  });
};

export const useUploadDocumentProject = () => {
  return useMutation({
    mutationFn: uploadDocumentProject,
    onSuccess: () => toast.success('Documento enviado com sucesso!'),
    onError: () => toast.error('Ocorreu um erro ao enviar o documento. Tenta novamente mais tarde.')
  });
};

export const useDeleteDocumentProject = () => {
  return useMutation({
    mutationFn: (url: string) => deleteDocumentProject(url),
    onSuccess: () => toast.success('Documento excluído com sucesso!'),
    onError: () => toast.error('Ocorreu um erro ao excluir o documento. Tente novamente.')
  });
};
export const useDownloadDocumentProject = () => {
  return useMutation({
    mutationFn: downloadDocumentProject,
    onError: () => toast.error('Erro ao baixar o documento. Tente novamente.'),
    onSuccess: async (response) => {
      const link = document.createElement('a');

      link.href = response.data;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);
    }
  });
};

export const useSendEMail = () => {
  return useMutation({
    mutationFn: sendEmail,
    onError: () => toast.error('Erro ao enviar email. Tente novamente.')
  });
};

export const useProjectRoles = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['project-roles'],
    queryFn: () => getProjectRoles()
  });

  return { projectRoles: data, isLoading };
};

export const useDeleteUserProjectRole = () => {
  return useMutation({
    mutationFn: (data: { projectId: string; userId: string }) => {
      return deleteUserProjectRole(data.projectId, data.userId);
    },
    onSuccess: () => toast.success('Usuário removido com sucesso!'),
    onError: () => toast.error('Ocorreu um erro ao remover o usuário. Tente novamente.')
  });
};

export const useShareProjectByUserEmail = () => {
  return useMutation({
    mutationFn: shareProjectByUserEmail,
    onError: (err: any) => {
      if (err?.response?.status === 409) {
        toast.error('Projeto ja compartilhado com o usuário.', { toastId: 'share-project-error' });
      } else {
        toast.error('Ocorreu um erro ao compartilhar o projeto. Tente novamente.');
      }
    }
  });
};

export const usePaymentMethods = (params: IGetPaymentMethods) => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['payment-methods', params],
    queryFn: () => getPaymentMethods(params)
  });

  return { paymentMethods: data, isLoading };
};

export const useProjectByIdUsers = (id: string) => {
  const [usersProject, setUsersProject] = useState<UserProject[]>([]);
  const {
    data = [],
    isLoading,
    refetch
  } = useQuery({
    enabled: Boolean(id),
    queryKey: ['projects', id, 'users'],
    queryFn: () => getProjectByIdUsers(id)
  });

  useEffect(() => {
    setUsersProject(data);
  }, [data]);

  return { usersProject, setUsersProject, isLoading, refetch };
};

export const useProjectByIdReports = (id: string) => {
  const { data = [], isLoading } = useQuery({
    enabled: Boolean(id),
    queryKey: ['projects', id, 'reports'],
    queryFn: () => getProjectByIdReports(id)
  });

  return { reports: data, isLoading };
};

export const useUpdateUseProject = () => {
  return useMutation({
    mutationFn: (params: IUpdateUserProject) => updateUserProject(params),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId, 'users'] });
      toast.success('Membro atualizado com sucesso!');
    },
    onError: () => toast.error('Ocorreu um erro ao atualizar o membro. Tente novamente.')
  });
};

export const useDeleteUserProject = () => {
  return useMutation({
    mutationFn: (params: IDeleteUserProject) => deleteUserProject(params),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId, 'users'] });
    }
  });
};

export const useSquads = (params: IGetSquads) => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['squads', params],
    queryFn: () => getSquads(params)
  });

  return { squads: data, isLoading };
};

export const useProtocols = (params: IGetProtocols) => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['protocols', params],
    queryFn: () => getProtocols(params)
  });

  return { protocols: data, isLoading };
};

export const useStatuses = () => {
  const { data = [] } = useQuery({
    queryKey: ['statuses'],
    queryFn: () => [
      { id: 'IN_PROGRESS', title: 'Em Andamento' },
      { id: 'REJECTED', title: 'Indeferido' },
      { id: 'WAITING_FOR_CUSTOMER', title: 'Aguardando Cliente' },
      { id: 'COMPLETED', title: 'Concluído' },
      { id: 'SUSPENDED', title: 'Suspenso' },
      { id: 'CLOSED', title: 'Cancelado' },
      { id: 'OPEN', title: 'A Iniciar' }
    ]
  });

  return { statuses: data };
};

export const useProjectByIdDashboard = ({ id, ...params }: IGetProjectByIdDashboard) => {
  const { data = {} as ProjectDashboard, isLoading } = useQuery({
    enabled: Boolean(id),
    queryKey: ['projects', id, 'dashboard', params],
    queryFn: () => getProjectByIdDashboard({ ...params, id })
  });

  return { dashboard: data, isLoading };
};
