import { useMutation, useQuery } from '@tanstack/react-query';

import { queryClient } from '@/providers';
import type { IListBanners } from '@/schemas';
import { bannerService } from '@/services';

type IUseBanners = { enabled?: boolean };
export const useBanners = (props?: IUseBanners) => {
  const { data, isLoading, error } = useQuery<IListBanners>({
    retry: 3,
    queryKey: ['banners'],
    enabled: props?.enabled,
    queryFn: () => bannerService.getBanners()
  });

  return { banners: data?.data || [], isLoading, error };
};

export const useDeleteBanner = () => {
  return useMutation({
    mutationFn: (id: string) => bannerService.deleteBanner(id),
    onSuccess: () => queryClient.invalidateQueries(['banners'])
  });
};
