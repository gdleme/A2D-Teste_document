import { InstitutionService } from '@/services/InstitutionService';
import { useQuery } from '@tanstack/react-query';

export function useListInstitution(page: number, limit: number) {
  const institutionService = new InstitutionService();

  return useQuery({
    queryKey: ['institutions'],
    queryFn: () => institutionService.findAll(page, limit)
  });
}
