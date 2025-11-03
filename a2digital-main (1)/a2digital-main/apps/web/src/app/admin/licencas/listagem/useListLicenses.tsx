import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { DeleteIcon, EditIcon } from '@/components/Icon/Icons';
import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useDeleteLicenseType, useListLicenseTypes } from '@/hooks/useLicenseType';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { queryClient } from '@/providers';
import type { LicenseType, PaginatedLicenseType } from '@/schemas/LicenseType';
import { ROUTERS } from '@/schemas/Routes';

export const useListLicenses = (value: string) => {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [search, setSearch] = useState<AutocompleteOptionProps>(null);
  const [licenseType, setLicenseType] = useState<LicenseType | null>(null);
  const { data = {} as PaginatedLicenseType, isLoading } = useListLicenseTypes({
    title: '',
    limit: 9999,
    page: 1
  });

  const deleteLicenseType = useDeleteLicenseType();
  const { updateSearchParams } = useSearchParamsHandler();

  useEffect(() => {
    if (value) {
      setSearch({
        id: data?.data?.find((item) => item.title === value)?.id,
        title: data?.data?.find((item) => item.title === value)?.title
      });
    }
  }, [data, value]);

  const columns: ResponsiveTableColumnsProps<{ days_before_notification: string } & LicenseType>[] =
    [
      {
        key: 'phase',
        label: 'Fase',
        filter: false,
        sortable: true,
        cell: (data) =>
          data['phase'].length > 45 ? data['phase'].slice(0, 45) + '...' : data['phase']
      },
      {
        key: 'title',
        label: 'Licença',
        filter: true,
        sortable: true,
        cell: (data) =>
          data['title'].length > 45 ? data['title'].slice(0, 45) + '...' : data['title']
      },
      {
        key: 'institution.title',
        label: 'Órgão de governo',
        filter: true,
        sortable: true,
        cell: (data) =>
          data['institution']['title'].length > 45
            ? data['institution']['title'].slice(0, 45) + '...'
            : data['institution']['title']
      },
      {
        key: 'days_before_notification',
        label: 'Notificação',
        filter: true,
        sortable: true
      },
      {
        key: 'actions',
        label: 'Ações',
        sortable: false,
        actions: [
          {
            key: 'update',
            label: 'Editar',
            icon: () => <EditIcon />,
            action: (data) => router.push(ROUTERS.LICENSES.UPDATE + '/' + data.id)
          },
          {
            key: 'delete',
            label: 'Excluir',
            icon: () => <DeleteIcon />,
            action: (data) => {
              setShowDeleteModal(true);

              setLicenseType(data);
            }
          }
        ]
      }
    ];

  function handleDelete() {
    deleteLicenseType.mutate(licenseType.id, {
      onSuccess: () => {
        queryClient.invalidateQueries(['license-types']);

        setShowDeleteModal(false);

        setLicenseType(null);
      }
    });
  }

  function handleChange(value: AutocompleteOptionProps) {
    setSearch(value);

    updateSearchParams({ title: value?.title });
  }

  return {
    search,
    columns,
    handleDelete,
    showDeleteModal,
    setShowDeleteModal,
    totalLicenses: data?.count ?? 0,

    setSearch,
    isLoading,
    handleChange,
    isLoadingDeleted: deleteLicenseType.isLoading,
    data: data?.data?.map((item) => ({
      ...item,
      days_before_notification: item.days_before_notification.join(', ') + ' dias'
    }))
  };
};
