import moment from 'moment';
import type React from 'react';
import { useLayoutEffect, useRef, useState } from 'react';

import { RenderConditional } from '@/components';
import { DeleteIcon, EditIcon, ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useDeleteUser, useUser, useUsers } from '@/hooks/useUser';
import { queryClient } from '@/providers';
import type { User } from '@/schemas';
import { ROUTERS } from '@/schemas/Routes';
import { useRouter } from '@bprogress/next';

interface IUseListCustomers {
  searchParams: { search: string; option: string };
}

export const useListCustomers = ({ searchParams }: IUseListCustomers) => {
  const router = useRouter();
  const selectedUser = useRef('');
  const [count, setCount] = useState(5);
  const [search, setSearch] = useState(searchParams.search ?? '');
  const [showConfirmDeleteUser, setShowConfirmDeleteUser] = useState(false);
  const [showSuccessDeleteUser, setShowSuccessDeleteUser] = useState(false);
  const [showConfirmDeleteDepartment, setShowConfirmDeleteDepartment] = useState(false);
  const [showSuccessDeleteDepartment, setShowSuccessDeleteDepartment] = useState(false);

  const { user } = useUser();
  const deleteUser = useDeleteUser();
  const { users = [], isLoading: isLoadingUsers } = useUsers({ include: 'userProjects' });
  const { updateSearchParams, removeSearchParam } = useSearchParamsHandler();

  const hasPermission = user?.role === 'ADMIN';

  const customerAdmin = hasPermission
    ? [
        {
          key: 'action',
          label: 'Ações',
          renderCell: (data) => (
            <div className="customers-list-actions-container">
              <ViewIcon
                onClick={() =>
                  router.push(`${ROUTERS.CUSTOMER.UPDATE}/${data.id}?opção=visualização`)
                }
              />
              <EditIcon
                onClick={() => router.push(`${ROUTERS.CUSTOMER.UPDATE}/${data.id}?opção=edição`)}
              />
            </div>
          )
        }
      ]
    : [];

  const customersColumns: ResponsiveTableColumnsProps<User>[] = [
    {
      key: 'name',
      label: 'Nome',
      sortable: true,
      filter: true
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      filter: true
    },
    {
      key: 'role',
      label: 'Perfil',
      sortable: true,
      filter: true
    },
    {
      key: 'department',
      label: 'Projetos',
      sortable: true,
      filter: true,
      cell: (data) => {
        const projects = data.projects || [];

        return (
          <>
            <RenderConditional conditional={projects.length > 0}>
              <div className="tooltip-container">
                Projetos
                <span className="tooltip-text">
                  {projects.map((project) => (
                    <div key={project.id}>{project.title}</div>
                  ))}
                </span>
              </div>
            </RenderConditional>

            <RenderConditional conditional={projects.length === 0 && data.role !== 'ADMIN'}>
              <span className="empty">Sem projetos</span>
            </RenderConditional>

            <RenderConditional conditional={data.role === 'ADMIN'}>
              <span className="empty">Todos os projetos</span>
            </RenderConditional>
          </>
        );
      }
    },
    {
      key: 'createdAt',
      label: 'Cadastro',
      sortable: true,
      cell: (data) => moment(data.createdAt).format('DD/MM/YYYY')
    },
    ...customerAdmin
  ];

  function handleChangeSearch(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;

    if (value) {
      setSearch(value);

      updateSearchParams({ search: value }, { scroll: false });
    } else {
      setSearch(value);

      removeSearchParam('search', { scroll: false });
    }
  }

  function handleDeleteUser() {
    deleteUser.mutate(selectedUser.current, {
      onSuccess: () => {
        setShowConfirmDeleteUser(false);

        setShowSuccessDeleteUser(true);

        queryClient.invalidateQueries(['users']);
      }
    });
  }

  useLayoutEffect(() => {
    router.prefetch(ROUTERS.CUSTOMER.CREATE);
  }, []);

  function handleShowAllUsers() {
    setCount((prev) => (prev === 5 ? 999999 : 5));
  }

  return {
    search,
    hasPermission,
    total: users.length,
    showSuccessDeleteUser,
    showConfirmDeleteUser,
    columns: customersColumns,
    isLoading: isLoadingUsers,
    data: users.slice(0, count),
    showConfirmDeleteDepartment,
    showSuccessDeleteDepartment,

    isLoadingDeleteUser: deleteUser.isLoading,

    setShowSuccessDeleteUser,
    setShowConfirmDeleteUser,
    setShowConfirmDeleteDepartment,
    setShowSuccessDeleteDepartment,

    handleDeleteUser,
    handleChangeSearch,
    handleShowAllUsers
  };
};
