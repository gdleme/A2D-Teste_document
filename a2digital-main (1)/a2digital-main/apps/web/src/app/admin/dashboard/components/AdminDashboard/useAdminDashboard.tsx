import { useState } from 'react';

import { ROUTERS } from '@/schemas/Routes';
import moment from 'moment';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { RenderConditional } from '@/components';
import {
  AddIcon,
  DeleteIcon,
  DownloadIcon,
  EditIcon,
  MinusOffIcon,
  MinusOnIcon,
  ViewIcon
} from '@/components/Icon/Icons';
import { Status } from '@/components/Status';

import { useBanners, useDeleteBanner } from '@/hooks/useBanner';
import { useCompanies, useCompaniesWithProjects, useUpdateCompany } from '@/hooks/useCompany';
import { useCustomerDashboard } from '@/hooks/useDashboard';
import { useDeleteGovernance, useGovernances } from '@/hooks/useGovernances';
import { useDeleteLicenseType, useListLicenseTypes } from '@/hooks/useLicenseType';
import { usePrices } from '@/hooks/usePrice';
import { useProjects } from '@/hooks/useProject';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useA2AdminDashboard, useDeleteUser, useUser, useUsers } from '@/hooks/useUser';

import { queryClient } from '@/providers';

import { getDownloadPriceTable } from '@/services/priceTableService';

import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import type { ResponsiveTableOrdersColumns } from '@/components/Tables/ResponsiveTableOrders';
import type { Banner, Company, IListProjectsData, User } from '@/schemas';
import type { A2Dashboard } from '@/schemas/Dashboard';
import type { ListGovernance } from '@/schemas/Governance';
import type { LicenseType } from '@/schemas/LicenseType';
import type { Price } from '@/schemas/Price';
export const useAdminDashboard = () => {
  const router = useRouter();
  const [companyIds, setCompanyIds] = useState([]);
  const [banner, setBanner] = useState<Banner>(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [openSubRows, setOpenSubRows] = useState<string[]>([]);
  const [selectedUser, setSelectedUser] = useState<User>(null);
  const [openSubSubRows, setOpenSubSubRows] = useState<string[]>([]);
  const [showDeleteUserModal, setShowDeleteUserModal] = useState(false);
  const [company, setCompany] = useState<AutocompleteOptionProps>(null);
  const [licenseType, setLicenseType] = useState<LicenseType | null>(null);
  const [governance, setGovernance] = useState<ListGovernance | null>(null);
  const [showDeleteBannerModal, setShowDeleteBannerModal] = useState(false);
  const [showDeleteLicenseModal, setShowDeleteLicenseModal] = useState(false);
  const [fetchDashboardCustomer, setFetchDashboardCustomer] = useState(false);
  const [deleteGovernanceConfirmationModalOpen, setDeleteGovernanceConfirmationModalOpen] =
    useState(false);

  const deleteUser = useDeleteUser();
  const deleteBanner = useDeleteBanner();
  const updateCompany = useUpdateCompany();
  const deleteGovernance = useDeleteGovernance();
  const deleteLicenseType = useDeleteLicenseType();
  const [openRows, setOpenRows] = useState<string[]>([]);
  const { removeSearchParam } = useSearchParamsHandler();
  const { users, isLoading: isLoadingUsers } = useUsers();
  const { prices, isLoading: isLoadingPrices } = usePrices();
  const { banners, isLoading: isLoadingBanners } = useBanners();
  const { projects = [], isLoading: isLoadingProjects } = useProjects();
  const { data: dashboard = {} as A2Dashboard } = useA2AdminDashboard();
  const { companies = [], isLoading: isLoadingCompanies } = useCompanies();
  const { governances, isLoading: isLoadingGovernances } = useGovernances({});

  const { data: orders, isLoading: isLoadingOrders } = useCompaniesWithProjects({
    per: 15,
    page: 1,
    taskIds: [],
    squadIds: [],
    states: [],
    scopeIds: [],
    projectIds: [],
    companyIds: [],
    protocolIds: [],
    paymentMethodIds: [],
    cities: []
  });

  const {
    dashboard: customerDashboard,
    refetch: refetchCustomerDashboard,
    isFetching: isLoadingDashboardCustomer
  } = useCustomerDashboard({
    companyId: company?.id,
    enabled: fetchDashboardCustomer
  });

  const { data: licenses, isLoading: isLoadingLicenses } = useListLicenseTypes({
    page: 1,
    title: '',
    limit: 9999
  });

  const concludedProjects = projects.filter((p) => p.status === 'Conclusão')?.length ?? 0;

  let activeGovernancePercentage = 0;
  let inactiveGovernancePercentage = 0;

  if (dashboard.governances?.total_governances > 0) {
    activeGovernancePercentage =
      (dashboard?.governances?.active_governances / dashboard?.governances?.total_governances) *
      100;
  }

  if (dashboard.governances?.total_governances > 0) {
    inactiveGovernancePercentage =
      (dashboard.governances?.inactive_governances / dashboard.governances?.total_governances) *
      100;
  }

  function handleSubmitViewDashCustomer() {
    setFetchDashboardCustomer(true);

    refetchCustomerDashboard();

    typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCompanyChange(value: AutocompleteOptionProps) {
    setCompany(value);

    setFetchDashboardCustomer(false);
  }

  function handleClearCompany() {
    setCompany(null);

    setFetchDashboardCustomer(false);

    removeSearchParam('opcao', { scroll: false });
  }

  const ordersStatus = {
    Abertura: <Status variant="primary">Abertura</Status>,
    Elaboração: <Status variant="primary">Elaboração</Status>,
    Protocolo: <Status variant="primary">Protocolo</Status>,
    Conclusão: <Status variant="completed">Concluído</Status>,
    Suspenso: <Status variant="off">Suspenso</Status>
  };

  const ordersColumns: ResponsiveTableColumnsProps<IListProjectsData>[] = [
    {
      key: 'comercial_ticket',
      label: 'Ticket Comercial',
      sortable: true,
      cell: (data) => `#${data['comercial_ticket']}`
    },
    {
      key: 'company.name',
      label: 'Empresa',
      sortable: true,
      cell: (data) =>
        data['company']['name'].length > 35
          ? data['company']['name'].slice(0, 35) + '...'
          : data['company']['name']
    },
    {
      key: 'title',
      label: 'Nome',
      sortable: true,
      cell: (data) =>
        data['title'].length > 35 ? data['title'].slice(0, 35) + '...' : data['title']
    },
    {
      key: 'created_at',
      label: 'Criação',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },

    {
      key: 'evolution',
      label: 'Evolução',
      sortable: true,
      styles: { textAlign: 'center' }
    },
    {
      key: 'task_pendency_count',
      label: 'Pendências',
      sortable: true,
      styles: { textAlign: 'center' },
      cell: (data) => `${data['task_pendency_count']}`
    },

    {
      key: 'status',
      label: 'Status',
      sortable: true,
      styles: { width: 100, textAlign: 'center' },
      renderCell: (data) => ordersStatus[data['status']]
    },
    {
      key: 'actions',
      label: 'Ações',
      styles: { textAlign: 'center' },
      actions: [
        {
          key: 'view',
          label: 'Ver',
          action: (data) => router.push(`${ROUTERS.LIST_ORDER}/${data.id}`),
          icon: () => <ViewIcon />
        }
      ]
    }
  ];

  const companiesColumns: ResponsiveTableColumnsProps<Company>[] = [
    {
      key: 'document',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['document'])
    },
    {
      key: 'name',
      label: 'Empresa',
      sortable: true
    },
    {
      key: 'updated_at',
      label: 'Integração',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      styles: { textAlign: 'center', width: 150 },
      renderCell: (data) =>
        data['netofficeIntegration'] ? (
          // biome-ignore lint/correctness/noChildrenProp: <explanation>
          <Status variant="primary" children="ON" />
        ) : (
          // biome-ignore lint/correctness/noChildrenProp: <explanation>
          <Status variant="off" children="OFF" />
        )
    }
  ];

  const usersColumns: ResponsiveTableColumnsProps<User>[] = [
    {
      key: 'name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'email',
      label: 'E-mail',
      sortable: true
    },
    // {
    //   key: 'company.name',
    //   label: 'Empresa',
    //   sortable: true,
    //   cell: (data) => data['company']['name']
    // },
    {
      key: 'role',
      label: 'Perfil',
      sortable: true,
      styles: { textAlign: 'center' }
    },
    {
      key: 'updatedAt',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updatedAt']).format('DD/MM/YYYY')
    },
    {
      key: 'createdAt',
      label: 'Criação',
      sortable: true,
      cell: (data) => moment(data['createdAt']).format('DD/MM/YYYY')
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.A2_UPDATE_USER}=${data.id}`)
        },
        {
          key: 'update',
          label: 'Editar',
          icon: () => <EditIcon />,
          action: (data) => router.push(`${ROUTERS.A2_UPDATE_USER}=${data.id}`)
        },
        {
          key: 'delete',
          label: 'Excluir',
          icon: () => <DeleteIcon />,
          action: (data) => {
            setSelectedUser(data);

            setShowDeleteUserModal(true);
          }
        }
      ]
    }
  ];

  async function handleDownload(data) {
    try {
      await getDownloadPriceTable(data.id, data.name);
    } catch {
      toast.error('Erro ao realizar o download da tabela de preços');
    }
  }

  const pricesColumns: ResponsiveTableColumnsProps<Price>[] = [
    {
      key: 'title',
      label: 'Empresa',
      sortable: true
    },
    {
      key: 'expired_at',
      label: 'Validade',
      sortable: true,
      cell: (data) => moment(data['expired_at']).format('DD/MM/YYYY')
    },
    {
      key: 'created_at',
      label: 'Cadastro',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'Status',
      label: 'Status',
      sortable: true,
      renderCell: (data) =>
        data.title === 'standard' ? (
          <div style={{ width: 100 }}>
            <Status variant="secondary">Permanente</Status>
          </div>
        ) : moment().isBetween(moment(data.created_at), moment(data['expired_at'])) ? (
          <div style={{ width: 100 }}>
            <Status variant="primary">Ativo</Status>
          </div>
        ) : (
          <div style={{ width: 100 }}>
            <Status variant="disabled">Inativo</Status>
          </div>
        )
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_PRICE}/${data.id}`)
        },
        {
          key: 'update',
          label: 'Editar',
          icon: () => <EditIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_PRICE}/${data.id}`)
        },
        {
          key: 'download',
          label: 'Baixar',
          icon: () => <DownloadIcon />,
          action: (data) => handleDownload({ id: data.id, name: data.id })
        }
      ]
    }
  ];

  const bannersColumns: ResponsiveTableColumnsProps<Banner>[] = [
    {
      key: 'title',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'image.name',
      label: 'Arquivo',
      sortable: true,
      cell: (data) => data['image']['name']
    },
    {
      key: 'created_at',
      label: 'Inclusão',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'published_at',
      label: 'Publicação',
      sortable: true,
      cell: (data) => moment(data['published_at']).format('DD/MM/YYYY')
    },
    {
      key: 'unpublished_at',
      label: 'Expiração',
      sortable: true,
      cell: (data) => moment(data['unpublished_at']).format('DD/MM/YYYY')
    },
    {
      key: 'Status',
      label: 'Status',
      sortable: true,
      styles: { textAlign: 'center', width: 150 },
      renderCell: (data) =>
        data['permanent'] ? (
          <Status variant="primary">Active</Status>
        ) : (
          <Status variant="disabled">Inactive</Status>
        )
    },
    {
      key: 'actions',
      label: 'Ações',
      styles: { textAlign: 'center' },
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_BANNER}/${data.id}`)
        },
        {
          key: 'update',
          label: 'Editar',
          icon: () => <EditIcon />,
          action: (data) => router.push(`${ROUTERS.LIST_BANNER}/${data.id}`)
        },
        {
          key: 'delete',
          label: 'Excluir',
          icon: () => <DeleteIcon />,
          action: (data) => {
            setBanner(data);

            setShowDeleteBannerModal(true);
          }
        }
      ]
    }
  ];

  const statusVariant = {
    Ativa: 'primary',
    Inapta: 'disabled',
    Suspensa: 'off',
    Baixada: 'secondary',
    Nula: 'null',
    'Ativa Não Regular': 'primary'
  };

  const governancesColumns: ResponsiveTableColumnsProps<ListGovernance>[] = [
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['cnpj'])
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true
    },
    {
      sortable: true,
      label: 'CNPJ Matriz',
      key: 'governance_parent.cnpj',
      cell: (data) =>
        cnpjFormatter(data['governance_parent'] ? data['governance_parent']['cnpj'] : data['cnpj'])
    },
    {
      key: 'created_at',
      label: 'Criação',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'updated_at',
      label: 'Atualização',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'Status',
      label: 'Status',
      sortable: true,
      renderCell: ({ status }) => (
        <div style={{ width: 120 }}>
          {/* biome-ignore lint/correctness/noChildrenProp: <explanation> */}
          <Status variant={statusVariant[status]} children={status} />
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'include',
          label: 'Incluir dados',
          icon: () => <AddIcon />,
          action: (data) => router.push(ROUTERS.GOVERNANCE.ADMIN_INCLUDE + '/' + data.id)
        },
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(ROUTERS.GOVERNANCE.ADMIN_VIEW + '/' + data.id)
        },
        {
          key: 'update',
          label: 'Editar',
          icon: () => <EditIcon />,
          action: (data) => router.push(ROUTERS.GOVERNANCE.UPDATE + '/' + data.id)
        },
        {
          key: 'delete',
          label: 'Excluir',
          icon: () => <DeleteIcon />,
          action: (data) => {
            setGovernance(data);

            setDeleteGovernanceConfirmationModalOpen(true);
          }
        }
      ]
    }
  ];

  const licensesColumns: ResponsiveTableColumnsProps<LicenseType>[] = [
    {
      key: 'title',
      label: 'Licença ou Alvará',
      sortable: true
    },
    {
      key: 'phase',
      label: 'Fase',
      sortable: true
    },
    {
      key: 'institution.title',
      label: 'Órgão',
      sortable: true,
      cell: (data) => data['institution']['title']
    },
    {
      key: 'days_before_notification',
      label: 'Notificação',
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
            setShowDeleteLicenseModal(true);

            setLicenseType(data);
          }
        }
      ]
    }
  ];

  const { user } = useUser();
  const companiesWithProjects = orders?.companies_with_projects || [];

  function toggleAll() {
    if (allExpanded) {
      setOpenRows([]);
      setOpenSubRows([]);
    } else {
      const allRowIds = companiesWithProjects.map((row) => row.id);
      const allSubItemIds = companiesWithProjects.flatMap(
        (row) => row.projects?.flatMap((item) => item.scopes?.map((sub) => sub.id) || []) || []
      );
      const allItemIds = companiesWithProjects.flatMap(
        (row) => row.projects?.map((item) => item.id) || []
      );

      setOpenRows([...allRowIds, ...allItemIds]);
      setOpenSubRows(allSubItemIds);
    }

    setAllExpanded(!allExpanded);
  }

  function toggleRow(id: string) {
    setOpenRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
    setAllExpanded(true);
  }

  function toggleSubRow(id: string) {
    setOpenSubRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
    setAllExpanded(true);
  }

  function toggleSubSubRow(id: string) {
    setOpenSubSubRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
    setAllExpanded(true);
  }

  const statusMap = {
    OPEN: 'A Iniciar',
    IN_PROGRESS: 'Em Andamento',
    REJECTED: 'Indeferido',
    WAITING_FOR_CUSTOMER: 'Aguardando Cliente',
    COMPLETED: 'Concluído',
    SUSPENDED: 'Suspenso',
    CLOSED: 'Cancelado',
    ELABORATION: 'Em Andamento',
    OPENING: 'A Iniciar',
    CONCLUSION: 'Concluído'
  };

  const orderColumns: Array<ResponsiveTableOrdersColumns<any> & { title?: string }> = [
    {
      key: 'category',
      style: { width: '150px' },
      title: 'Categoria',
      label: () => (
        <div className="order-label-container">
          Categoria{' '}
          <div className="order-icon-container" onClick={toggleAll}>
            {allExpanded ? <MinusOffIcon /> : <MinusOnIcon />}
          </div>
        </div>
      ),
      cell: (row) => {
        const isProject = row.projects?.length > 0;
        const isPackages = row.scopes?.length > 0;
        const isServices = row.tasks?.length > 0;

        const isOpen = openRows.includes(row.id);
        const isSubOpen = openSubRows.includes(row.id);
        const isSubSubOpen = openSubSubRows.includes(row.id);

        const handleToggle = () => {
          if (isProject) toggleRow(row.id);
          else if (isPackages) toggleSubRow(row.id);
          else if (isServices) toggleSubSubRow(row.id);
        };

        let title = 'Serviço';

        if (row?.projects?.length > 0) title = 'Fonte PG';

        if (row?.scopes?.length > 0) title = 'Projeto';

        if (row?.tasks?.length > 0) title = 'Pacote';

        return (
          <div className="order-category-container">
            {title}
            <RenderConditional conditional={isProject || isPackages || isServices}>
              <div
                className="order-icon-container"
                onClick={handleToggle}
                style={{ cursor: 'pointer' }}
              >
                {isProject ? isOpen ? <MinusOffIcon /> : <MinusOnIcon /> : null}
                {isPackages ? isSubOpen ? <MinusOffIcon /> : <MinusOnIcon /> : null}
                {isServices ? isSubSubOpen ? <MinusOffIcon /> : <MinusOnIcon /> : null}
              </div>
            </RenderConditional>
          </div>
        );
      }
    },
    {
      key: 'description',
      label: 'Descrição',
      sortable: true,
      style: { width: '250px' },
      cell: (row) => {
        if (row?.scopes)
          return (
            <Link
              href={
                (user?.role === 'ADMIN' ? ROUTERS.ORDER.ADMIN_VIEW : ROUTERS.ORDER.CUSTOMER_VIEW) +
                '/' +
                row?.id
              }
              style={{ color: '#667085' }}
            >
              {row?.title}
            </Link>
          );

        if (row?.status || row?.tasks) return row?.title;

        return row?.name;
      }
    },
    {
      key: 'Nr° Proposta',
      label: 'Nr° Proposta',
      style: { width: '100px' },
      cell: (row) => {
        if (row?.scopes) {
          return (
            <Link
              target="_blank"
              rel="noreferrer"
              href={row?.document_url ? row?.document_url : '#'}
              style={{ color: '#667085', textDecoration: 'underline' }}
            >
              {row?.proposal}
            </Link>
          );
        }

        return '';
      }
    },
    {
      key: 'Nº de documento',
      label: 'N° Protocolo',
      style: { width: '150px' },
      cell: (row) => row?.protocol
    },
    {
      key: 'observation',
      label: 'Observação',
      style: { width: '250px' },
      cell: (row) => row?.observations
    },
    {
      key: 'status',
      label: 'Status Operacional',
      style: { width: '150px' },
      cell: (row) => {
        if (row?.projects || row?.tasks) return '';

        return statusMap[row.status] || 'Aberto';
      }
    },
    // {
    //   key: 'financial-status',
    //   label: 'Status Financeiro',
    //   style: { width: '150px' }
    // },
    // {
    //   key: 'Saldo a Faturar',
    //   label: 'Saldo em aberto',
    //   sortable: true,
    //   style: { width: '150px' }
    // },
    // {
    //   key: 'Status Faturamento',
    //   label: 'Saldo a faturar',
    //   style: { width: '150px' }
    // },
    // {
    //   key: 'ticket',
    //   label: 'Boleto',
    //   style: { width: '100px' }
    // },
    // {
    //   key: 'Boleto Custas',
    //   label: 'Boleto Custas',
    //   style: { width: '100px' }
    // },
    {
      key: 'Responsável operacional',
      label: 'Responsável operacional',
      style: { width: '100px' }
    },
    {
      key: 'Squad',
      label: 'Squad',
      style: { width: '100px' },
      cell: (row) => row?.squad
    },
    {
      key: 'Líder',
      label: 'Lider de projeto',
      style: { width: '100px' },
      cell: (row) => row?.squad_leader
    },
    {
      key: 'Município',
      label: 'Município',
      style: { width: '100px' },
      cell: (row) => row?.city
    },
    {
      key: 'Estado',
      label: 'Estado',
      style: { width: '100px' },
      cell: (row) => row?.uf
    },
    {
      key: 'Forma de Pagamento',
      label: 'Forma de Pagamento',
      style: { width: '150px' },
      cell: (row) => row?.payment_method
    },
    {
      key: 'Data da compra',
      label: 'Data da compra',
      style: { width: '100px' },
      cell: (row) => {
        if (row?.scopes) return moment().format('DD/MM/YYYY');
      }
    }
    // {
    //   key: 'Saldo em aberto de Custa',
    //   label: 'Saldo em aberto de Custa',
    //   style: { width: '200px' }
    // },
    // {
    //   key: 'Guias pagas',
    //   label: 'Guias pagas',
    //   style: { width: '100px' }
    // }
  ];

  async function handleExportOrdersTable(_type: 'PDF' | 'CSV') {
    // const data = projects.map((project) => ({
    //   'Ticket Comercial': '#' + project.comercial_ticket,
    //   Empresa: project.company.name,
    //   Pedido: '#',
    //   Criação: moment(project.created_at).format('DD/MM/YYYY'),
    //   Status: project.status,
    //   Evolução: project.evolution,
    //   Pendências: project.task_pendency_count
    // }));
    // switch (type) {
    //   case 'CSV':
    //     await downloadCSV(data, 'A2_Pedidos');
    //     break;
    //   case 'PDF':
    //     await downloadPDF(data, 'Pedidos', 'A2_Pedidos');
    // }
  }

  async function handleExportCompaniesTable(type: 'PDF' | 'CSV') {
    const data = companies.map((company) => ({
      ID: company.id,
      CNPJ: company.document,
      Empresa: company.name, //@ts-ignore
      Integração: moment(company.updated_at).format('DD/MM/YYYY'),
      Status: company.netofficeIntegration ? 'Ativo' : 'Inativo'
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Empresas');

        break;
      case 'PDF':
        await downloadPDF(data, 'Empresas', 'A2_Empresas');
    }
  }

  async function handleExportUsersTable(type: 'PDF' | 'CSV') {
    const data = users.map((user) => ({
      Nome: user.name,
      'E-mail': user.email,
      Empresa: user.company.name,
      Perfil: user.role,
      Criação: moment(user.created_at).format('DD/MM/YYYY'),
      'Último acesso': moment(user.updated_at).format('DD/MM/YYYY'),
      Status: '#'
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Usuários');

        break;
      case 'PDF':
        await downloadPDF(data, 'Usuários', 'A2_Usuários');
    }
  }

  async function handleExportPricesTable(type: 'PDF' | 'CSV') {
    const data = prices.map((price) => ({
      ID: price['id'],
      'Nome da Lista': '#',
      Empresa: price['title'],
      Validade: moment(price['company_price_tables'][0]?.expired_at).format('DD/MM/YYYY'),
      Criação: moment(price['created_at']).format('DD/MM/YYYY'),
      Status: '#'
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Lista_de_Preços');

        break;
      case 'PDF':
        await downloadPDF(data, 'Lista_de_Preços', 'A2_Lista_de_Preços');
    }
  }

  async function handleExportBannersTable(type: 'PDF' | 'CSV') {
    const data = banners.map((banner) => ({
      ID: banner['id'],
      Nome: banner['title'],
      Arquivo: banner['image']?.name ?? '#',
      Inclusão: moment(banner['created_at']).format('DD/MM/YYYY'),
      Publicação: moment(banner['published_at']).format('DD/MM/YYYY'),
      Expiração: moment(banner['unpublished_at']).format('DD/MM/YYYY'),
      Status: banner['permanent'] ? 'Ativo' : 'Inativo'
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Marketing');

        break;
      case 'PDF':
        await downloadPDF(data, 'Marketing', 'A2_Marketing');
    }
  }

  async function handleExportGorvenancesTable(type: 'PDF' | 'CSV') {
    const data = governances.map((governance) => ({
      ID: governance['id'],
      CNPJ: governance['cnpj'],
      Empresa: governance['legal_name'],
      Criação: moment(governance['created_at']).format('DD/MM/YYYY'),
      Atualização: moment(governance['updated_at']).format('DD/MM/YYYY'),
      Status: governance['status']
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Governança_Societária');

        break;
      case 'PDF':
        await downloadPDF(data, 'Governança Societária', 'A2_Governança_Societária');
    }
  }

  async function handleExportLicensesTable(type: 'PDF' | 'CSV') {
    const data = licenses?.data.map((license) => ({
      ID: license['id'],
      'Licença ou Alvará': license['title'],
      Fase: license['phase'],
      'Órgão  ': license['institution']['title'],
      Notificação: license['days_before_notification']
    }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Licenças_e_Alvarás');

        break;
      case 'PDF':
        await downloadPDF(data, 'Licenças e Alvarás', 'A2_Licenças_e_Alvarás');
    }
  }

  function handleUpdateCompany() {
    if (companyIds.length) {
      const filteredCompanies = companies.filter((company) => companyIds.includes(company.id));

      for (const company of filteredCompanies) {
        updateCompany.mutate({
          id: company.id,
          data: { netofficeIntegration: !company.netofficeIntegration }
        });
      }
    }
  }

  function handleDeleteLicense() {
    deleteLicenseType.mutate(licenseType.id, {
      onSuccess: () => {
        queryClient.invalidateQueries(['license-types']);

        setShowDeleteLicenseModal(false);

        setLicenseType(null);
      }
    });
  }

  function handleDeleteGovernance() {
    deleteGovernance.mutate(governance.id, {
      onSuccess: () => {
        setDeleteGovernanceConfirmationModalOpen(false);

        queryClient.invalidateQueries(['governances']);
      }
    });
  }

  function handleDeleteUser() {
    deleteUser.mutate(selectedUser?.id, {
      onSuccess: () => {
        setShowDeleteUserModal(false);

        queryClient.invalidateQueries(['users']);
      }
    });
  }

  function handleDeleteBanner() {
    deleteBanner.mutate(banner?.id, { onSuccess: () => setShowDeleteBannerModal(false) });
  }

  return {
    users,
    company,
    banners,
    projects,
    companies,
    openRows,
    governance,
    governances,
    openSubRows,
    orderColumns,
    openSubSubRows,
    customerDashboard,
    showDeleteUserModal,
    showDeleteLicenseModal,
    showDeleteBannerModal,
    isLoadingDashboardCustomer,
    activeGovernancePercentage,
    inactiveGovernancePercentage,
    isLoadingOrders: isLoadingOrders,
    totalOrders: dashboard.projects ?? 0,
    deleteGovernanceConfirmationModalOpen,
    isLoadingDeleteUser: deleteUser.isLoading,
    isLoadingDeleteBanner: deleteBanner.isLoading,
    totalUsers: dashboard.users?.total_users ?? 0,
    isLoadingDeletedLicense: deleteLicenseType.isLoading,
    isLoadingDeleteGovernance: deleteGovernance.isLoading,
    companiesWithProjects: orders?.companies_with_projects || [],

    usersColumns,
    ordersColumns,
    bannersColumns,
    pricesColumns,
    licensesColumns,
    companiesColumns,
    governancesColumns,

    isLoadingUsers,
    isLoadingPrices,
    isLoadingBanners,
    isLoadingLicenses,
    isLoadingProjects,
    isLoadingCompanies,
    isLoadingGovernances,

    setCompany,
    setCompanyIds,
    setShowDeleteUserModal,
    setShowDeleteBannerModal,
    setShowDeleteLicenseModal,
    setDeleteGovernanceConfirmationModalOpen,

    handleDeleteUser,
    handleDeleteBanner,
    handleClearCompany,
    handleCompanyChange,
    handleUpdateCompany,
    handleDeleteLicense,
    handleDeleteGovernance,
    handleExportUsersTable,
    handleExportOrdersTable,
    handleExportPricesTable,
    handleExportBannersTable,
    handleExportLicensesTable,
    handleExportCompaniesTable,
    handleExportGorvenancesTable,
    handleSubmitViewDashCustomer,

    prices: prices.map((data) => ({
      ...data,
      expired_at: data['company_price_tables'][0]?.expired_at
    })),
    projectConclusion:
      projects.length > 0 ? ((concludedProjects / projects.length) * 100).toFixed(0) : 0,
    activeUsersPercentage:
      dashboard.users?.total_users > 0
        ? (dashboard.users?.active_users / dashboard.users?.total_users) * 100
        : 0,
    licenses: licenses?.data?.map((item) => ({
      ...item,
      days_before_notification: item.days_before_notification.join(', ') + ' dias'
    }))
  };
};
