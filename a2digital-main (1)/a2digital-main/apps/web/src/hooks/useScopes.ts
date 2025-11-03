import { type IGetScopes, getScopes } from '@/services/projectService';
import { useQueries, useQuery } from '@tanstack/react-query';

export const useScopes = (params: IGetScopes) => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['scopes', params],
    queryFn: () => getScopes(params)
  });

  return { scopes: data, isLoading };
};
