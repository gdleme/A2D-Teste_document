import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { queryClient } from '@/providers';
import type { Company } from '@/schemas';
import {
  type IGetCompaniesWithProjects,
  companyProjectShare,
  getCompanies,
  getCompaniesWithProjects,
  updateCompany
} from '@/services';

type IUseCompanies = { enabled?: boolean; companyIds?: string[] };
export const useCompanies = (props?: IUseCompanies, formatted?: (data: Company[]) => any[]) => {
  const { data, isSuccess, isLoading, error } = useQuery<Company[]>({
    enabled: props?.enabled,
    queryKey: ['companies', props],
    queryFn: () => getCompanies(props),
    select: (data) => (formatted ? formatted(data) : data)
  });

  return { companies: isSuccess ? data : [], isLoading, error };
};

export const useUpdateCompany = () => {
  return useMutation({
    onError: (error: string) => toast.error(error.toString()),
    mutationFn: ({ id, data }: { id: string; data: Partial<Company> }) => updateCompany(id, data),
    onSuccess: () => {
      toast.success('Company updated successfully', { toastId: 'company-updated' });

      queryClient.invalidateQueries(['companies']);
    }
  });
};

export const useCompaniesWithProjects = (params: IGetCompaniesWithProjects) => {
  return useQuery({
    keepPreviousData: true,
    queryKey: ['companies', 'projects', params],
    queryFn: () => getCompaniesWithProjects(params)
  });
};

export const useCompanyProjectShare = () => {
  return useMutation({ mutationFn: companyProjectShare });
};
