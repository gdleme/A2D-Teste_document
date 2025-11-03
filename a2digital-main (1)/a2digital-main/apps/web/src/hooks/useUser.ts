import { useMutation, useQuery } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { queryClient } from '@/providers';
import type { User } from '@/schemas';
import { ROUTERS } from '@/schemas/Routes';
import {
  type ICreateDepartment,
  type ICreateUser,
  type IUpdateDepartment,
  type IUpdateUser,
  bulkCreateUsers,
  createDepartment,
  createUser,
  deleteDepartment,
  deleteUser,
  getUser,
  getUserReports,
  getUsers,
  updateDepartment,
  updateUser
} from '@/services';
import { getA2Dashboard, getCustomerDashboard } from '@/services/dashboardService';

type IUseUser = { initialData?: User; includes?: string };
export const useUser = (props?: IUseUser) => {
  const { data, isLoading, error } = useQuery<User>({
    initialData: props?.initialData,
    queryKey: ['user', props?.includes],
    queryFn: () => getUser('me', { includes: props?.includes })
  });

  return { user: data, isLoading, error };
};

export const useUserById = (userId: string) => {
  const { data, isLoading, error } = useQuery<User>({
    queryKey: [`user/${userId}`],
    queryFn: () => getUser(userId)
  });

  return { user: data, isLoading, error };
};

type IUseUsers = { initialData?: User[]; enabled?: boolean; companyId?: string; include?: string };
export const useUsers = (props?: IUseUsers) => {
  const { data, isLoading, error } = useQuery<User[]>({
    queryKey: ['users', { ...props }],
    enabled: props?.enabled,
    queryFn: () => getUsers({ companyId: props?.companyId, include: props?.include }),
    initialData: props?.initialData
  });

  return { users: data || [], isLoading, error };
};

export const useCreateUser = () => {
  const path = usePathname();

  return useMutation({
    onError: (error: string) => toast.error(error.toString()),
    mutationFn: (data: ICreateUser) => createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);

      window.location.replace(
        path.includes('admin') ? ROUTERS.CUSTOMER.ADMIN_LIST : `${ROUTERS.CUSTOMER.LIST}`
      );
    }
  });
};

export const useBulkCreateUser = () => {
  return useMutation({
    onError: (error: string) => toast.error(error.toString()),
    mutationFn: (data: File) => bulkCreateUsers(data)
  });
};

export const useCreateDepartment = () => {
  return useMutation({
    onError: (error: string) => toast.error(error.toString()),
    mutationFn: (data: ICreateDepartment) => createDepartment(data)
  });
};

export const useUpdateDepartment = () => {
  const router = useRouter();

  return useMutation({
    onError: (error: string) => toast.error(error.toString()),
    mutationFn: (data: IUpdateDepartment) => updateDepartment(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['departments']);

      router.replace(`${ROUTERS.CUSTOMER.LIST}?option=areas`);
    }
  });
};

export const useDeleteUser = () => {
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onError: (error: string) => toast.error(error.toString())
  });
};

export const useDeleteDepartment = () => {
  return useMutation({
    mutationFn: (id: string) => deleteDepartment(id),
    onError: (error: string) => toast.error(error.toString())
  });
};

export const useA2AdminDashboard = () => {
  return useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => getA2Dashboard()
  });
};

export const useCustomerDashboard = (companyId: string, enabled: boolean) => {
  return useQuery({
    enabled,
    queryKey: ['customer', 'dashboard', companyId],
    queryFn: () => getCustomerDashboard(companyId)
  });
};

export const useUpdateUser = () => {
  const path = usePathname();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: IUpdateUser) => updateUser(data),
    onError: (error: string) => toast.error(error.toString()),
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);

      router.replace(
        path.includes('admin') ? ROUTERS.CUSTOMER.ADMIN_LIST : `${ROUTERS.CUSTOMER.LIST}`
      );
    }
  });
};

export const useUserReports = (params?: { enabled?: boolean }) => {
  const { data = [], isLoading } = useQuery({
    enabled: params?.enabled,
    queryKey: ['users', 'me', 'reports'],
    queryFn: () => getUserReports()
  });

  return { reports: data, isLoading };
};
