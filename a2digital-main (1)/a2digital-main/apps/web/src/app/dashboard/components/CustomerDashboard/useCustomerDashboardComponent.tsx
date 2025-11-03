import moment from 'moment';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { RenderConditional } from '@/components';
import { DownloadIcon, MinusOffIcon, MinusOnIcon, ViewIcon } from '@/components/Icon/Icons';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import type { ResponsiveTableOrdersColumns } from '@/components/Tables/ResponsiveTableOrders';
import { useCompaniesWithProjects, useCompanyProjectShare } from '@/hooks/useCompany';
import { useCustomerDashboard } from '@/hooks/useDashboard';
import { useGovernances, useHistoryGovernanceDocumentDownload } from '@/hooks/useGovernances';
import { useProjects, useShareProjectByUserEmail } from '@/hooks/useProject';
import { useCreateReport, useReportsMutation } from '@/hooks/useReports';
import { useScopes } from '@/hooks/useScopes';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useTasks } from '@/hooks/useTasks';

import type { CustomerDashboard } from '@/schemas/Dashboard';
import type { CustomerGovernanceLicense, ListGovernance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { getCompaniesWithProjects } from '@/services';
import { dateFormatted, getDayRangeUTC } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { currencyFormatter } from '@/utils/currencyFormatter';
import { useRouter } from '@bprogress/next';
import Link from 'next/link';
import { toast } from 'react-toastify';

interface FilterChart {
  startAt: string;
  endAt: string;
  serviceUF: string;
}

const LOCAL_STORAGE_KEY = '@A2_SELECTED_COLUMNS';
const defaultFilters = { companies: [], projects: [], scopes: [], tasks: [] };

const defaultAppliedFilters = {
  ...defaultFilters,
  states: [],
  cities: [],
  squads: [],
  status: [],
  protocols: [],
  paymentMethods: [],
  projectEndAt: null,
  projectStartAt: null
};

export const useCustomerDashboardComponent = (
  dashboard: CustomerDashboard,
  type: 'CUSTOMER' | 'ADMIN',
  companyId?: string
) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { projects = [] } = useProjects();
  const { tasks = [] } = useTasks({ per: 99999 });
  const { scopes = [] } = useScopes({ per: 99999 });
  const showColumnsRef = useRef<HTMLDivElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [openRows, setOpenRows] = useState<string[]>([]);
  const [filters, setFilters] = useState(defaultFilters);
  const { updateSearchParams } = useSearchParamsHandler();
  const [openSubRows, setOpenSubRows] = useState<string[]>([]);
  const [openSubSubRows, setOpenSubSubRows] = useState<string[]>([]);
  const [filterChart, setFilterChart] = useState<FilterChart | null>(null);
  const [option, setOption] = useState(searchParams.get('opcao') ?? 'pedidos');
  const [selectedRows, setSelectedRows] = useState<{ id: string; type: string }[]>([]);
  const [showModalColumnsDimensions, setShowModalColumnsDimensions] = useState({ top: 0, left: 0 });
  const { dashboard: currentDashboard } = useCustomerDashboard({
    companyId: companyId,
    initialData: dashboard,
    endAt: filterChart?.endAt,
    startAt: filterChart?.startAt,
    serviceUF: filterChart?.serviceUF
  });
  const showExportRef = useRef<HTMLDivElement>(null);
  const [showExport, setShowExport] = useState(false);
  const [hasFilters, setHasFilters] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [sharedProjectModalOpen, setSharedProjectModalOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(defaultAppliedFilters);
  const [showModalExportDimensions, setShowModalExportDimensions] = useState({ top: 0, left: 0 });
  const [filtersColumns] = useState([
    'Squad',
    'Lider de projeto',
    'Município',
    'Estado',
    'Forma de Pagamento',
    'Data da compra',
    // 'Saldo em aberto de Custa',
    // 'Guias pagas',
    // 'Permissão',
    // 'Responsável Operacional',
    'N° Protocolo'
    // 'Boleto Custas'
  ]);
  const [order, setOrder] = useState({ field: 'tasks.updated_at', direction: 'desc' });
  const [showColumns, setShowColumns] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState([
    'Categoria',
    'Descrição',
    'Nr° Proposta',
    'Observação',
    // 'Faturamento',
    'Saldo a faturar',
    // 'Saldo em aberto',
    // 'Boleto',
    'Relatório',
    'Status Operacional'
    // 'Status Financeiro'
  ]);
  const [page, setPage] = useState(1);
  const generateReportMutations = useReportsMutation();
  const companyProjectShare = useCompanyProjectShare();
  const { governances = [] } = useGovernances({ companyId: companyId });

  const { data: orders, isLoading: isLoadingOrders } = useCompaniesWithProjects({
    per: 15,
    page: page,
    field: order.field,
    companyId: companyId,
    direction: order.direction,
    projectEndAt: hasFilters ? appliedFilters.projectEndAt : null,
    projectStartAt: hasFilters ? appliedFilters.projectStartAt : null,
    taskIds: hasFilters ? appliedFilters.tasks.map((task) => task?.id) : [],
    squadIds: hasFilters ? appliedFilters.squads.map((squad) => squad?.id) : [],
    states: hasFilters ? appliedFilters.states.map((state) => state?.name) : [],
    scopeIds: hasFilters ? appliedFilters.scopes.map((scope) => scope?.id) : [],
    status: hasFilters ? appliedFilters.status.map((status) => status?.name) : [],
    projectIds: hasFilters ? appliedFilters.projects.map((project) => project?.id) : [],
    companyIds: hasFilters ? appliedFilters.companies.map((company) => company?.id) : [],
    protocolIds: hasFilters ? appliedFilters.protocols.map((protocol) => protocol?.id) : [],
    paymentMethodIds: hasFilters
      ? appliedFilters.paymentMethods.map((paymentMethod) => paymentMethod?.id)
      : []
  });

  const companiesWithProjects = orders?.companies_with_projects ?? [];

  function handleOptionChange(value: string) {
    setOption(value);

    updateSearchParams({ opcao: value }, { scroll: false });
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

  const handleSharedProject = (row: any) => {
    if (row?.projects?.length > 0) {
      setSelectedRows([]);
      setSelectedRows([{ id: row.id, type: 'package' }]);
    }

    if (row?.scopes?.length > 0) {
      setSelectedRows([{ id: row.id, type: 'project' }]);
    }

    setSharedProjectModalOpen(true);
  };

  const orderColumns: Array<ResponsiveTableOrdersColumns<any> & { title?: string }> = [
    {
      key: 'category',
      style: { width: '150px' },
      onPress: (value) => handleSharedProject(value),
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
      onSort(_key, direction) {
        setOrder({
          field: 'companies.name',
          direction: direction === 'ascending' ? 'asc' : 'desc'
        });
      },
      cell: (row) => {
        if (row?.scopes?.length > 0) {
          return (
            <Link
              target="_blank"
              rel="noreferrer"
              href={
                (type === 'ADMIN' ? ROUTERS.ORDER.ADMIN_VIEW : ROUTERS.ORDER.CUSTOMER_VIEW) +
                '/' +
                row?.id
              }
              style={{ color: '#667085' }}
            >
              {row?.title}
            </Link>
          );
        }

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
    {
      key: 'financial-status',
      label: 'Status Financeiro',
      style: { width: '150px' }
    },
    {
      key: 'Saldo a Faturar',
      label: 'Saldo em aberto',
      sortable: true,
      style: { width: '150px' }
    },
    {
      key: 'Status Faturamento',
      label: 'Saldo a faturar',
      style: { width: '150px' },
      sortable: true,
      onSort(_key, direction) {
        setOrder({
          field: 'billings.pending_billing',
          direction: direction === 'ascending' ? 'asc' : 'desc'
        });
      },
      cell: (row) => {
        if (row?.projects?.length) {
          const totalPending = row?.projects
            ?.flatMap((project) => project.scopes)
            ?.reduce((acc, scope) => {
              return acc + Number(scope.total_pending_billing || 0);
            }, 0);

          return currencyFormatter(totalPending || 0);
        }
        if (row?.scopes?.length) {
          const totalPending = row?.scopes?.reduce((acc, scope) => {
            return acc + Number(scope.total_pending_billing || 0);
          }, 0);

          return currencyFormatter(totalPending || 0);
        }

        return currencyFormatter(Number(row?.total_pending_billing || row?.pending_billing || 0));
      }
    },
    {
      key: 'ticket',
      label: 'Boleto',
      style: { width: '100px' }
    },
    {
      key: 'Boleto Custas',
      label: 'Boleto Custas',
      style: { width: '100px' }
    },
    {
      key: 'report',
      label: 'Relatório',
      style: { width: '100px' }
    },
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
        if (row?.scopes) {
          return row?.created_at ? dateFormatted(new Date(row?.created_at)) : '';
        }
      }
    },
    {
      key: 'Saldo em aberto de Custa',
      label: 'Saldo em aberto de Custa',
      style: { width: '200px' }
    },
    {
      key: 'Guias pagas',
      label: 'Guias pagas',
      style: { width: '100px' }
    }
    // {
    //   key: 'Responsável Operacional',
    //   label: 'Responsável Operacional',
    //   style: { width: '250px' }
    // }
  ];

  const governanceColumns: ResponsiveTableColumnsProps<ListGovernance>[] = [
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['cnpj'])
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true,
      cell: (data) =>
        data?.legal_name?.length > 35 ? data?.legal_name?.slice(0, 35) + '...' : data?.legal_name
    },
    {
      key: 'address',
      label: 'Endereço',
      sortable: true,
      cell: (data) =>
        data?.address?.length > 35 ? data?.address?.slice(0, 35) + '...' : data?.address
    },
    {
      key: 'city.name',
      label: 'Cidade',
      sortable: true,
      cell: (data) => (data['city'] ? data['city']['name'] : '#')
    },
    {
      key: 'state.name',
      label: 'UF',
      sortable: true,
      cell: (data) => (data['state'] ? data['state']['name'] : '#')
    },
    {
      label: 'CNPJ da Matriz',
      sortable: true,
      key: 'governance_parent.cnpj',
      cell: (data) =>
        cnpjFormatter(data['governance_parent'] ? data['governance_parent']['cnpj'] : data['cnpj'])
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          action: (data) => router.push(`${ROUTERS.GOVERNANCE.CUSTOMER_VIEW}/${data.id}`),
          icon: () => <ViewIcon />
        }
      ]
    }
  ];

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(undefined);

  const handleDownloadDocuments = async (row: CustomerGovernanceLicense) => {
    for await (const document of row.documents) {
      await historyGovernanceDocumentDownload.mutateAsync({
        category: 'licenses',
        documentId: document.id,
        cnpj: row.governance.cnpj
      });
    }
  };

  const licenseStatus = (data: CustomerGovernanceLicense) => {
    const expiredAt = data['expired_at'] ?? new Date();

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = data['days_before_notification']?.length
      ? data['days_before_notification'].reverse()
      : [];

    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);

    const isProtocolada = data['status'] === 'Protocolada';

    const statusVariant = isProtocolada
      ? 'primary'
      : isExpired
        ? 'disabled'
        : isExpiringSoon
          ? 'off'
          : 'primary';

    const statusText = isProtocolada
      ? 'Protocolo realizado'
      : isExpired
        ? 'Inactive'
        : isExpiringSoon
          ? 'Ativo. Vencimento próximo'
          : 'Active';

    return (
      <div style={{ width: 150 }}>
        {/* biome-ignore lint/correctness/noChildrenProp: <explanation> */}
        <Status variant={statusVariant} children={statusText} />
      </div>
    );
  };

  const licenseColumns: ResponsiveTableColumnsProps<CustomerGovernanceLicense>[] = [
    {
      key: 'title',
      label: 'Licença ou  Alvará',
      sortable: true,
      filter: true,
      cell: (data) => (data?.title?.length > 35 ? data?.title?.slice(0, 35) + '...' : data?.title)
    },
    {
      key: 'governance.cnpj',
      label: 'CNPJ',
      sortable: true,
      filter: true,
      cell: (data) => (data['governance'] ? cnpjFormatter(data['governance']['cnpj']) : '#')
    },
    {
      key: 'governance.title',
      label: 'Razão Social',
      cell: (data) =>
        data['governance']
          ? data['governance']['title'].length > 35
            ? data['governance']['title'].slice(0, 35) + '...'
            : data['governance']['title']
          : '#'
    },
    {
      sortable: true,
      key: 'operated_at',
      label: 'Data de Emissão',
      cell: (data) => moment(data['operated_at']).format('DD/MM/YYYY')
    },
    {
      sortable: true,
      label: 'Vencimento',
      key: 'expired_at',
      cell: (data) => (data['expired_at'] ? moment(data['expired_at']).format('DD/MM/YYYY') : '#')
    },
    {
      key: 'status',
      label: 'Status',
      renderCell: licenseStatus
    },
    {
      key: 'actions',
      label: 'Ações',
      sortable: false,
      actions: [
        {
          key: 'download',
          label: 'Downloads',
          icon: () => <DownloadIcon />,
          action: handleDownloadDocuments,
          visible: (row) => row.documents?.length > 0
        }
      ]
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showColumnsRef.current && !showColumnsRef.current.contains(event.target as Node)) {
        setShowColumns(false);
      }

      if (showExportRef.current && !showExportRef.current.contains(event.target as Node)) {
        setShowExport(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const institutionsGraphics = [];

  const columns = {
    pedidos: orderColumns,
    governancas: governanceColumns,
    'licencas-e-alvaras': licenseColumns
  };

  const data = {
    pedidos: [],
    governancas: governances,
    'licencas-e-alvaras': []
  };

  const description = {
    pedidos: 'Acompanhe o andamentos dos pedidos feitos à A2 Soluções Inteligentes',
    governancas: 'Acompanhe o status de todas as licenças ligadas à Governança.',
    'licencas-e-alvaras':
      'Acompanhe o status de todas as licenças ligadas aos perfis de Governança gerenciadas.'
  };

  const links = {
    pedidos: ROUTERS.ORDER.CUSTOMER_LIST,
    governancas: ROUTERS.GOVERNANCE.CUSTOMER_LIST,
    'licencas-e-alvaras': ROUTERS.GOVERNANCE.CUSTOMER_LICENSE_LIST
  };

  function handleFilterColumn(column: string) {
    setSelectedColumns((prev) => {
      const update = prev.includes(column)
        ? prev.filter((col) => col !== column)
        : [...prev, column];

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(update));

      return update;
    });
  }

  function handleShowModalColumns(event: React.MouseEvent<HTMLButtonElement>) {
    const { top, left } = event.currentTarget.getBoundingClientRect();
    setShowColumns(true);
    setShowModalColumnsDimensions({ top: top + 50, left: left - 128 });
  }

  const handleApplyFilters = () => {
    if (hasFilters) {
      setHasFilters(false);
      setFilters(defaultFilters);
      setAppliedFilters(defaultAppliedFilters);
    } else {
      setAppliedFilters({ ...defaultAppliedFilters, ...filters });
      setHasFilters(true);
    }

    setPage(1);
  };

  const handleModalApplyFilters = (data) => {
    const dateRange = data?.date ? getDayRangeUTC(data?.date) : null;

    setAppliedFilters({
      tasks: data?.task ? [data.task] : [],
      cities: data?.city ? [data.city] : [],
      states: data?.state ? [data.state] : [],
      scopes: data?.scope ? [data.scope] : [],
      companies: data?.company ? [data.company] : [],
      projects: data?.project ? [data.project] : [],
      squads: data?.squad ? [data.squad] : [],
      protocols: data?.protocol ? [data.protocol] : [],
      paymentMethods: data?.paymentMethod ? [data.paymentMethod] : [],
      status: data?.status ? [data.status] : [],
      projectStartAt: dateRange?.startAt || null,
      projectEndAt: dateRange?.endAt || null
    });

    setPage(1);
    setHasFilters(true);
  };

  const createReport = useCreateReport();
  const handleCreateReport = (data: any) => {
    if (companiesWithProjects.length > 0) {
      const companyIds = companiesWithProjects.map((company) => company.id);
      const projectIds = companiesWithProjects.flatMap((company) =>
        company.projects.map((project) => project.id)
      );

      createReport.mutate(
        {
          emails: data.emails,
          message: data.message,
          filters: {
            companyIds: companyIds,
            projectIds: projectIds,
            taskIds: appliedFilters.tasks.map((task) => task?.id),
            squadIds: appliedFilters.squads.map((squad) => squad?.id),
            states: appliedFilters.states.map((state) => state?.name),
            scopeIds: appliedFilters.scopes.map((scope) => scope?.id),
            protocolIds: appliedFilters.protocols.map((protocol) => protocol?.id),
            cities: appliedFilters.cities.map((city) => city?.name),
            paymentMethodIds: appliedFilters.paymentMethods.map(
              (paymentMethod) => paymentMethod?.id
            )
          },
          scheduling: { ...data.scheduling, TYPE: 'XLSX|CSV' }
        },
        {
          onSuccess: () => {
            setHasFilters(false);
            setShowReport(false);
            setFilters(defaultFilters);
            setAppliedFilters(defaultAppliedFilters);
            toast.success('Relatório criado com sucesso!');
          },
          onError: () => {
            toast.error('Erro ao criar relatório.');
          }
        }
      );
    } else {
      toast.error('Nehum pedido encontrado.');
    }
  };

  const handleShowModalShareProject = () => {
    if (selectedRows.length > 0) {
      setSharedProjectModalOpen(true);
    } else {
      toast.error('Selecione pelo menos uma linha.');
    }
  };

  const shareProjectByUserEmail = useShareProjectByUserEmail();

  const handleShareProjectSubmit = (data: {
    name: string;
    email: string;
    role: string;
    message: string;
  }) => {
    if (selectedRows.some((item) => item.type === 'package')) {
      companyProjectShare.mutate(
        {
          name: data.name,
          role: data.role,
          email: data.email,
          message: data.message,
          companyIds: selectedRows.map((item) => item.id)
        },
        {
          onSuccess: () => {
            toast.success('Fonte pagadora compartilhada com sucesso!', {
              toastId: 'share-project-success'
            });

            setSelectedRows([]);
            setSharedProjectModalOpen(false);
          }
        }
      );
    } else {
      const projectIds = selectedRows
        .filter((row) => row.type === 'project')
        .map((item) => item.id);

      for (const projectId of projectIds) {
        shareProjectByUserEmail.mutate(
          {
            name: data.name,
            email: data.email,
            projectId: projectId,
            message: data.message,
            projectRole: data.role
          },
          {
            onSuccess: () => {
              toast.success('Projeto compartilhado com sucesso!', {
                toastId: 'share-project-success'
              });
            }
          }
        );
      }
      setSelectedRows([]);
      setSharedProjectModalOpen(false);
    }
  };

  const handleCloseModalShareProject = () => {
    setSelectedRows([]);
    setSharedProjectModalOpen(false);
  };

  const sentinelRef = useRef<HTMLDivElement>(null);

  function handleShowModalExport(event: React.MouseEvent<SVGSVGElement>) {
    const { top, left } = event.currentTarget.getBoundingClientRect();
    setShowExport(true);
    setShowModalExportDimensions({ top: top + 35, left: left });
  }

  const handleDownloadExport = async (type: 'XLSX' | 'CSV' | 'PDF') => {
    try {
      setShowExport(false);
      const data = await getCompaniesWithProjects({ page: 1, per: 9999999999999 });

      const dataXlsx = [
        {
          sheet: 'Projetos',
          columns: [
            { label: 'Fonte Pagadora', value: 'company_name' },
            { label: 'Projeto', value: 'project_title' },
            { label: 'Pacote', value: 'scope_title' },
            { label: 'Serviços', value: 'task_title' },
            { label: 'N° da Proposta', value: 'proposal_number' },
            { label: 'Status', value: 'status' },
            { label: 'Observação', value: 'observations' },
            // { label: 'Status Faturamento', value: 'billing_status' },
            { label: 'Saldo a faturar', value: 'billing_balance' },
            // { label: 'Pagamento', value: 'payment' },
            { label: 'Squad', value: 'squad_name' },
            { label: 'Líder de projeto', value: 'squad_leader' },
            { label: 'Estado', value: 'state' },
            { label: 'Município', value: 'city' },
            { label: 'N° do protocolo', value: 'protocol' },
            { label: 'Forma de pagamento', value: 'payment_method' },
            { label: 'Data da Compra', value: 'created_at', format: 'd-mmm-yy' }
            // { label: 'Saldo em aberto', value: 'Saldo em aberto' }
          ],
          content: data.companies_with_projects.flatMap((company) =>
            company.projects.flatMap((project) =>
              project.scopes.flatMap((scope) =>
                scope.tasks.map((task) => ({
                  company_name: company.name,
                  project_title: project.title,
                  scope_title: scope.title,
                  task_title: task.title,
                  proposal_number: project.proposal,
                  status: statusMap[project.status],
                  observations: task.observations,
                  // billing_status: 'FATURADO',
                  billing_balance: `R$ ${task?.billing_balance?.toFixed(2)}`,
                  // payment: 'R$ 0,00',
                  squad_name: project.squad,
                  squad_leader: project.squad_leader,
                  state: task.uf,
                  city: task.city,
                  protocol: task.protocol,
                  payment_method: project.payment_method,
                  created_at: moment(project.created_at).format('DD/MM/YYYY')
                  // open_balance: 'R$ 0,00'
                }))
              )
            )
          )
        }
      ];

      const csv = data.companies_with_projects.flatMap((company) =>
        company.projects.flatMap((project) =>
          project.scopes.flatMap((scope) =>
            scope.tasks.map((task) => ({
              'Fonte Pagadora': company.name,
              Projeto: project.title,
              Pacote: scope.title,
              Serviço: task.title,
              'N° da Proposta': project.proposal,
              Status: statusMap[project.status],
              Observação: task.observations,
              // 'Status Faturamento': 'FATURADO',
              'Saldo a faturar': `R$ ${task?.billing_balance?.toFixed(2)}`,
              // Pagamento: 'R$ 0,00',
              Squad: project.squad,
              'Líder de projeto': project.squad_leader,
              Estado: task.uf,
              Município: task.city,
              'N° do protocolo': task.protocol,
              'Forma de pagamento': project.payment_method,
              'Data da Compra': moment(project.created_at).format('DD/MM/YYYY')
              // 'Saldo em aberto': 'R$ 0,00'
            }))
          )
        )
      );

      generateReportMutations.mutate(
        { type, data: type === 'XLSX' ? dataXlsx : csv },
        { onSuccess: () => setShowExport(false) }
      );
    } catch (error) {
      toast.error('Erro ao processar os dados do Excel: ' + error);
    }
  };

  return {
    option,
    page,
    scopes,
    tasks,
    setPage,
    showExport,
    showExportRef,
    showModalExportDimensions,
    hasGovernances: !!governances?.length,
    sentinelRef,
    filters,
    projects,
    openRows,
    hasFilters,
    setFilters,
    openSubRows,
    selectedRows,
    showColumns,
    showFilters,
    showReport,
    setShowReport,
    setShowFilters,
    setShowColumns,
    showColumnsRef,
    filtersColumns,
    searchParams,
    openSubSubRows,
    orderColumns,
    filterChart,
    setFilterChart,
    sharedProjectModalOpen,
    handleShareProjectSubmit,
    setSharedProjectModalOpen,
    handleShowModalShareProject,
    handleCloseModalShareProject,
    handleFilterColumn,
    isLoadingOrders,
    handleCreateReport,
    selectedColumns,
    setSelectedRows,
    currentDashboard,
    updateSearchParams,
    handleOptionChange,
    link: links[option],
    handleApplyFilters,
    institutionsGraphics,
    handleShowModalExport,
    handleDownloadExport,
    handleShowModalColumns,
    handleModalApplyFilters,
    columns: columns[option],
    showModalColumnsDimensions,
    setShowModalColumnsDimensions,
    description: description[option],
    orders: companiesWithProjects || [],
    createReportIsLoading: createReport.isLoading,
    isLoadingProjectShare: companyProjectShare.isLoading,
    data: type === 'ADMIN' ? data[option] : data[option].slice(0, 3),
    companies: companiesWithProjects.map((item) => ({ id: item.id, name: item.name }))
  };
};
