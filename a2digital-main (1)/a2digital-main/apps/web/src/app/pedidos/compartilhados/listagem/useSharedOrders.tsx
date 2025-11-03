import { ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useUser } from '@/hooks/useUser';
import type { User } from '@/schemas';
import { useRouter } from '@bprogress/next';
import { useCallback, useEffect, useState } from 'react';

export const useSharedOrders = (value: string) => {
  const router = useRouter();
  const [search, setSearch] = useState(value);
  const { user = {} as User, isLoading } = useUser();

  const { updateSearchParams } = useSearchParamsHandler();

  const role = {
    ADMIN: 'Administrador(a)',
    COWORKER: 'Colaborador(a)',
    MANAGER: 'Gerente',
    VISITOR: 'Visitante',
    OWNER: 'Proprietário(a)'
  };

  const columns: ResponsiveTableColumnsProps<{ id: string; title: string; role: string }>[] = [
    {
      key: 'title',
      label: 'Projeto'
    },
    {
      key: 'role',
      label: 'Permissão',
      cell: (data) => role[data.role] || '--'
    },
    {
      key: 'action',
      label: 'Ações',
      renderCell: (data) => (
        <div>
          <ViewIcon
            style={{ cursor: 'pointer' }}
            onClick={() => router.push(`/pedidos/compartilhados/visualizar/${data.id}`)}
          />
        </div>
      )
    }
  ];

  function handleSearch(value: string) {
    setSearch(value);
    updateSearchParams({ search: value }, { scroll: false });
  }

  const filtersOrders = useCallback(() => {
    if (!search) return user?.projects;

    return user.projects?.filter((project) =>
      project.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, user.projects]);

  return { user, search, isLoading, columns, handleSearch, data: filtersOrders() || [] };
};
