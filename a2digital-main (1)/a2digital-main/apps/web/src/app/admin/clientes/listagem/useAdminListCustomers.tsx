import { RenderConditional } from '@/components';
import { CustomSwitch } from '@/components/CustomSwitch';
import { DeleteIcon, EditIcon, ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCompanies, useUpdateCompany } from '@/hooks/useCompany';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useDeleteUser, useUsers } from '@/hooks/useUser';
import { queryClient } from '@/providers';
import type { Company, User } from '@/schemas';
import { ROUTERS } from '@/schemas/Routes';
import { dateFormatted } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { useRouter } from '@bprogress/next';
import { useCallback, useEffect, useState } from 'react';

export const useAdminListCustomers = (searchParams: { search: string; option: string }) => {
  const router = useRouter();
  const [userData, setUserData] = useState<User | null>(null);
  const [search, setSearch] = useState(searchParams.search || '');
  const [option, setOption] = useState(searchParams.option || 'clientes');
  const [showConfirmDeleteUserModal, setShowConfirmDeleteUserModal] = useState(false);
  const [showSuccessDeleteUserModal, setShowSuccessDeleteUserModal] = useState(false);

  const deleteUserMutation = useDeleteUser();
  const updateCompanyMutation = useUpdateCompany();
  const { companies = [], isLoading: isLoadingCompanies } = useCompanies();
  const { updateSearchParams, removeSearchParam } = useSearchParamsHandler();
  const { users = [], isLoading: isLoadingUsers } = useUsers({
    include: 'companies, userProjects'
  });

  const columnsUsers: ResponsiveTableColumnsProps<User>[] = [
    {
      key: 'name',
      label: 'Nome'
    },
    {
      key: 'email',
      label: 'Email'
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
      key: 'company',
      label: 'Cliente',
      cell: (data) =>
        data?.company?.name
          ? data?.company?.name?.length > 20
            ? `${data?.company?.name?.slice(0, 20)} ...`
            : data?.company?.name
          : '——'
    },
    {
      key: 'role',
      label: 'Perfil'
    },
    {
      key: 'created_at',
      label: 'Criado em',
      cell: ({ created_at }) => dateFormatted(new Date(created_at))
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Visualizar',
          icon: () => <ViewIcon />,
          action: (data) =>
            router.push(`${ROUTERS.CUSTOMER.ADMIN_UPDATE}/${data.id}?opção=visualização`)
        },
        {
          key: 'update',
          label: 'Edição',
          icon: () => <EditIcon />,
          action: (data) => router.push(`${ROUTERS.CUSTOMER.ADMIN_UPDATE}/${data.id}?opção=edição`)
        },
        {
          key: 'delete',
          label: 'Deletar',
          icon: () => <DeleteIcon />,
          action: (data) => {
            setShowConfirmDeleteUserModal(true);
            setUserData(data);
          }
        }
      ]
    }
  ];

  useEffect(() => {
    if (searchParams.search) {
      setSearch(searchParams.search);
    }

    if (searchParams.option) {
      setOption(searchParams.option);
    }
  }, [searchParams]);
  function handleToggleIntegration(company: Company) {
    updateCompanyMutation.mutate({
      id: company.id,
      data: { netofficeIntegration: !company.netofficeIntegration }
    });
  }

  const columnsCompanies: ResponsiveTableColumnsProps<Company>[] = [
    {
      key: 'name',
      label: 'Nome',
      cell: (data) => (data.name.length > 40 ? `${data.name.slice(0, 40)} ...` : data.name)
    },
    {
      key: 'document',
      label: 'CNPJ',
      cell: (data) => cnpjFormatter(data.document)
    },
    {
      key: 'netofficeIntegration',
      label: 'Integração com NetOffice',
      styles: { textAlign: 'center' },
      renderCell: (data) => (
        <div className={data.netofficeIntegration ? 'list-table-yes' : 'list-table-no'}>
          {data.netofficeIntegration ? 'SIM' : 'NÃO'}
        </div>
      )
    },
    {
      key: 'created_at',
      label: 'Criado em',
      cell: ({ created_at }) => dateFormatted(new Date(created_at))
    },
    {
      key: 'action',
      label: 'Ações',
      renderCell: (company) => (
        <CustomSwitch
          value={company.netofficeIntegration}
          onChange={() => handleToggleIntegration(company)}
        />
      )
    }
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

  function handleChangeOption(value: string) {
    if (value) {
      setSearch('');
      setOption(value);
      updateSearchParams({ option: value, search: '' }, { scroll: false });
    } else {
      setSearch('');
      setOption(value);
      updateSearchParams({ option: '', search: '' }, { scroll: false });
    }
  }

  const title = {
    clientes: 'Listagem de usuários cadastrados.',
    empresas: 'Listagem de empresas do netoffice cadastrado.'
  };

  function handleDeleteUser() {
    deleteUserMutation.mutate(userData.id, {
      onSuccess: () => {
        queryClient.invalidateQueries(['users']);
        setShowConfirmDeleteUserModal(false);
        setShowSuccessDeleteUserModal(true);
      }
    });
  }

  const filterUsers = useCallback(() => {
    if (!search) return users;

    const lowerSearch = search.toLowerCase();

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerSearch) ||
        user.email.toLowerCase().includes(lowerSearch) ||
        user.company?.name?.toLowerCase().includes(lowerSearch)
    );
  }, [search, users]);

  const filterCompanies = useCallback(() => {
    if (!search) return companies;

    const lowerSearch = search.toLowerCase();

    return companies.filter(
      (company) =>
        company.name.toLowerCase().includes(lowerSearch) ||
        company.document.toLowerCase().includes(lowerSearch)
    );
  }, [search, companies]);

  return {
    search,
    option,
    total: users.length,
    title: title[option],
    showConfirmDeleteUserModal,
    showSuccessDeleteUserModal,
    totalCompanies: companies.length,
    isLoading: isLoadingUsers || isLoadingCompanies,
    isLoadingDeleteUser: deleteUserMutation.isLoading,
    data: option === 'clientes' ? filterUsers() : filterCompanies(),
    totalCompaniesIntegrations: companies.filter((company) => company.netofficeIntegration).length,

    handleDeleteUser,
    handleChangeSearch,
    handleChangeOption,
    setShowConfirmDeleteUserModal,
    setShowSuccessDeleteUserModal,
    columns: option === 'clientes' ? columnsUsers : columnsCompanies
  };
};
