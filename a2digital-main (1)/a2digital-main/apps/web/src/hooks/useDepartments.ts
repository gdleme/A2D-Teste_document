import { useQuery } from '@tanstack/react-query';

import type { Department } from '@/schemas';
import { getDepartments } from '@/services';

export const useDepartments = (companyId: string, initialData?: Department[]) => {
  const { data, isLoading } = useQuery({
    enabled: !!companyId,
    queryKey: ['departments'],
    initialData: initialData ?? [],
    queryFn: () => getDepartments({ companyId })
  });

  return { departments: data || [], isLoading };
};
