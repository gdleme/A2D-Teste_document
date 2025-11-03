import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { toast } from 'react-toastify';

import type { FindAllLicenseType } from '@/schemas/LicenseType';
import { ROUTERS } from '@/schemas/Routes';
import { LicenseTypeService } from '@/services/LicenseTypeService';

function useLicenseTypeService() {
  return useMemo(() => new LicenseTypeService(), []);
}

export function useCreateLicenseType() {
  const router = useRouter();
  const service = useLicenseTypeService();

  return useMutation({
    mutationFn: service.create,
    onSuccess: () => {
      toast.success('Licença cadastrada com sucesso!');

      return router.replace(ROUTERS.LICENSES.LIST);
    },
    onError: (error: any) => {
      if (error?.response?.status === 409) {
        return toast.error(
          'Já existe uma licença cadastrada com este nome. Por favor, escolha um nome diferente.',
          {
            style: { width: 400 }
          }
        );
      }

      return toast.error(
        'Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente mais tarde.',
        {
          style: { width: 400 }
        }
      );
    }
  });
}

export function useUpdateLicenseType() {
  const router = useRouter();
  const service = useLicenseTypeService();

  return useMutation({
    mutationFn: service.update,
    onSuccess: () => router.replace(ROUTERS.LICENSES.LIST)
  });
}

export function useDeleteLicenseType() {
  const service = useLicenseTypeService();

  return useMutation({ mutationFn: service.delete });
}

export function useListLicenseTypes(query: FindAllLicenseType) {
  const service = useLicenseTypeService();

  return useQuery({
    queryKey: ['license-types', { query }],
    queryFn: () => service.findAll(query)
  });
}

export function useByLicenseTypeId(id: string) {
  const service = useLicenseTypeService();

  return useQuery({
    enabled: Boolean(id),
    queryKey: ['license-type', id],
    queryFn: () => service.findById(id)
  });
}

export function useBulkCreateLicenseType() {
  const service = useLicenseTypeService();

  return useMutation({ mutationFn: service.bulkCreate });
}
