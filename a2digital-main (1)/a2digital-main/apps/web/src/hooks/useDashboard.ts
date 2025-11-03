import type { CustomerDashboard } from '@/schemas/Dashboard';
import { getCustomerDashboard } from '@/services/dashboardService';
import { useQuery } from '@tanstack/react-query';

type IUseCustomerDashboard = {
  endAt?: string;
  startAt?: string;
  enabled?: boolean;
  companyId: string;
  serviceUF?: string;
  onSuccess?: () => void;
  initialData?: CustomerDashboard;
};
export const useCustomerDashboard = ({ initialData, ...params }: IUseCustomerDashboard) => {
  const { data, isSuccess, isLoading, refetch, isFetching } = useQuery<CustomerDashboard>({
    enabled: params.enabled,
    initialData: initialData,
    onSuccess: params.onSuccess,
    queryKey: ['customer-dashboard', params],
    queryFn: () => getCustomerDashboard(params)
  });

  return { dashboard: isSuccess ? data : null, isLoading, refetch, isFetching };
};
