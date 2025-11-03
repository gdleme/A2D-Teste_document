import { useMutation, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { toast } from 'react-toastify';

import { queryClient } from '@/providers';
import type { ListGovernance } from '@/schemas/Governance';
import {
  type EGovernanceCategories,
  type EHistoryCategories,
  GovernanceService,
  type IGovernanceService
} from '@/services/GovernanceService';

export const useGovernanceService = (): IGovernanceService => {
  return useMemo(() => new GovernanceService(), []);
};

export const useGovernances = (params?: { companyId?: string }) => {
  const service = useGovernanceService();

  const { data, isSuccess, isLoading, isFetching, error, refetch } = useQuery<ListGovernance[]>({
    queryKey: ['governances', { page: 1, per: 99999, params }],
    queryFn: () => service.getGovernances({ page: 1, per: 99999, companyId: params?.companyId })
  });

  return { governances: isSuccess ? data : [], isFetching, isLoading, error, refetch };
};

export const useHistoryGovernanceDocumentDownload = (documentUrl: string) => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.HistoryGovernanceDocumentDownloadBody) =>
      service.historyGovernanceDocumentDownload(data),
    onSuccess: async (response: any) => {
      const link = document.createElement('a');

      link.href = response.data;

      link.setAttribute('download', documentUrl);

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);
    }
  });
};

export const useHistoryGovernanceDocumentDelete = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.HistoryGovernanceDocumentDeleteBody) =>
      service.historyGovernanceDocumentDelete(data)
  });
};

export const useHistoryGovernanceDocumentUpload = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.HistoryGovernanceDocumentUploadBody) =>
      service.historyGovernanceDocumentUpload(data)
  });
};

export const useGovernanceById = (id: string) => {
  const service = useGovernanceService();

  return useQuery({
    enabled: Boolean(id),
    queryKey: ['governance', id],
    queryFn: () => service.getGovernance(id),
    onError: () => toast.error('Erro ao carrega a governança')
  });
};

export const useGovernanceDetailsById = (id: string) => {
  const service = useGovernanceService();

  return useQuery({
    enabled: Boolean(id),
    queryKey: ['governance', 'details', id],
    queryFn: () => service.getGovernanceDetails(id),
    onError: () => toast.error('Erro ao carrega a governança')
  });
};

export const useGetFieldHistoryGovernance = (
  category: EHistoryCategories,
  governanceId: string,
  params?: IGovernanceService.FieldFilters,
  formatted?: (data: any) => any,
  onSuccess?: (data: any) => any
) => {
  const service = useGovernanceService();

  return useQuery({
    onSuccess,
    enabled: Boolean(governanceId),
    queryKey: [category, 'governance', governanceId, { query: params }],
    queryFn: () => service.getFieldHistory(category, governanceId, params),
    onError: () => toast.error('Erro ao carregar o histórico'),
    select: (data) => (formatted ? formatted(data) : data)
  });
};

export const useDeleteGovernance = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (id: string) => service.delete(id),
    onError: () => toast.error('Erro ao delete a governança.'),
    onSuccess: () => toast.success('Governança deletada com sucesso.')
  });
};

export const useListCnpjGovernance = () => {
  const service = useGovernanceService();

  return useQuery({
    queryKey: ['cnpjs', 'governances'],
    queryFn: () => service.getGovernanceCnpjs()
  });
};

export const useCreateGovernance = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.CreateGovernanceBody) => service.create(data)
  });
};

export const useUpdateGovernance = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.UpdateGovernanceBody) => service.update(data),
    onSuccess: () => queryClient.invalidateQueries(['governances', { page: 1, per: 99999 }])
  });
};

export const useCreateBulkGovernance = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: File) => service.bulkCreate(data),
    onError: () => toast.error('Erro ao cadastrar governanças. Tente novamente')
  });
};

export const useHistoryGovernanceLicense = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IGovernanceService.HistoryGovernanceLicense) =>
      service.historyGovernanceLicense(data)
  });
};

export const useListGovernanceHistoryLicenses = ({ search }: { search?: string }) => {
  const service = useGovernanceService();

  return useQuery({
    queryKey: ['governance', 'history', 'licenses', { search }],
    queryFn: () => service.getHistoryGovernanceLicense({ search })
  });
};

interface IUseIncludeDataField<T> {
  data: T;
  governanceId: string;
  option: EGovernanceCategories;
}

export const useIncludeDataField = <T>() => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IUseIncludeDataField<T>) =>
      service.includeDataField<T>(data.option, data.governanceId, data.data)
  });
};

interface IUseUpdateFieldHistory {
  data: object;
  governanceId: string;
  option: EGovernanceCategories;
}

export const useUpdateFieldHistory = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (data: IUseUpdateFieldHistory) =>
      service.updateFieldHistory(data.option, data.governanceId, data.data)
  });
};

export const useCreateFieldHistoryStateRegistration = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (governanceId: string) =>
      service.createHistoryGovernanceStateRegistration(governanceId)
  });
};

export const useUpdateFieldHistoryStateRegistration = () => {
  const service = useGovernanceService();

  return useMutation({
    mutationFn: (governanceId: string) =>
      service.updateHistoryGovernanceStateRegistration(governanceId)
  });
};

export const useGetGovernancesWithStateRegistration = (
  params?: IGovernanceService.GetGovernancesWithStateRegistrationQuery
) => {
  const service = useGovernanceService();

  return useQuery({
    queryKey: ['governances', 'state-registration', params],
    queryFn: () => service.getGovernancesWithStateRegistration(params)
  });
};
