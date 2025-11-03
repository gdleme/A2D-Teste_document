import { getCities, getCountries, getStatesByCountry } from '@/services/addressService';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export const useCities = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: getCities,
    onError: () => toast.error('Erro ao obter cidades')
  });
};

export const useStates = (countryId: string) => {
  return useQuery({
    enabled: !!countryId,
    queryKey: ['states', countryId],
    queryFn: () => getStatesByCountry(countryId)
  });
};

export const useCountries = () => {
  return useQuery({
    queryKey: ['countries'],
    queryFn: () => getCountries()
  });
};
