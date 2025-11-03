import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { AddIcon, DeleteIcon, EditIcon, ViewIcon } from '@/components/Icon/Icons';
import type { AutocompleteOptionProps } from '@/components/Inputs/Autocomplete';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCompanies } from '@/hooks/useCompany';
import { useDeleteGovernance, useGovernances } from '@/hooks/useGovernances';
import { useProjects } from '@/hooks/useProject';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import { useCustomerDashboard, useUser } from '@/hooks/useUser';
import { queryClient } from '@/providers';
import type { IListProjectsData } from '@/schemas';
import type { ListGovernance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export const useAdminCoworkerDashboard = () => {
  const router = useRouter();
  const { user } = useUser();
  const [company, setCompany] = useState<AutocompleteOptionProps>(null);
  const { companies = [], isLoading: isLoadingCompanies } = useCompanies();
  const [governance, setGovernance] = useState<ListGovernance | null>(null);
  const [fetchDashboardCustomer, setFetchDashboardCustomer] = useState(false);
  const [deleteGovernanceConfirmationModalOpen, setDeleteGovernanceConfirmationModalOpen] =
    useState(false);

  const deleteGovernance = useDeleteGovernance();
  const { removeSearchParam } = useSearchParamsHandler();
  const { governances, isLoading: isLoadingGovernances } = useGovernances({});
  const { projects = [], isLoading: isLoadingProjects } = useProjects({
    companyId: user?.company?.id
  });
  const {
    data: customerDashboard,
    refetch: refetchCustomerDashboard,
    isFetching: isLoadingDashboardCustomer
  } = useCustomerDashboard(company?.id, fetchDashboardCustomer);

  function handleCompanyChange(value: AutocompleteOptionProps) {
    setCompany(value);

    setFetchDashboardCustomer(false);
  }

  function handleSubmitViewDashCustomer() {
    setFetchDashboardCustomer(true);

    refetchCustomerDashboard();

    typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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

  const ordersColumns: ResponsiveTableColumnsProps<IListProjectsData>[] = [
    {
      key: 'comercial_ticket',
      label: 'Ticket Comercial',
      sortable: true
    },
    {
      key: 'company.name',
      label: 'Empresa',
      sortable: true
    },
    {
      key: 'order_name',
      label: 'Pedido',
      sortable: true
    },
    {
      key: 'created_at',
      label: 'Criação',
      sortable: true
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
      styles: { textAlign: 'center' }
    },

    {
      key: 'status',
      label: 'Status',
      sortable: true,
      styles: { width: 100, textAlign: 'center' }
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

  function handleDeleteGovernance() {
    deleteGovernance.mutate(governance.id, {
      onSuccess: () => {
        setDeleteGovernanceConfirmationModalOpen(false);

        queryClient.invalidateQueries(['governances']);
      }
    });
  }

  async function handleExportGovernancesTable(type: 'PDF' | 'CSV') {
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

  function handleClearCompany() {
    setCompany(null);

    setFetchDashboardCustomer(false);

    removeSearchParam('opcao', { scroll: false });
  }

  return {
    company,
    projects,
    governance,
    companies,
    governances,
    customerDashboard,
    isLoadingProjects,
    isLoadingCompanies,
    isLoadingGovernances,
    isLoadingDashboardCustomer,
    deleteGovernanceConfirmationModalOpen,
    isLoadingDeleteGovernance: deleteGovernance.isLoading,

    setCompany,
    setDeleteGovernanceConfirmationModalOpen,

    ordersColumns,
    governancesColumns,

    handleClearCompany,
    handleCompanyChange,
    handleDeleteGovernance,
    handleExportOrdersTable,
    handleSubmitViewDashCustomer,
    handleExportGovernancesTable
  };
};
