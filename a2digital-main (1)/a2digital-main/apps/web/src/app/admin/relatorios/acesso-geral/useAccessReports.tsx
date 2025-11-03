import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useAccessReportsChart,
  userListAllCompanyReports,
  userListAllProjectReports,
  userListAllUserReports
} from '@/hooks/useAccessReports';
import type {
  AccessReportCompany,
  AccessReportProject,
  AccessReportUser
} from '@/schemas/AccessReport';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export interface FilterChart {
  type: 'day' | 'month';
  year: {
    id: string | number;
    startAt: string;
    endAt: string;
  };
  month: {
    id: string;
    startAt: string;
    endAt: string;
  };
}

export function useAccessReports() {
  const router = useRouter();
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);
  const [filtersAccess, setFilterAccess] = useState<FilterChart>({} as FilterChart);

  const { data: access } = useAccessReportsChart({
    event: 'LOGIN',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersAccess)
  });
  const { data: order } = useAccessReportsChart({
    event: 'PROJECT_VIEW',
    type: filtersOrder.type,
    ...getAccessReportParams(filtersOrder)
  });

  const { data: users, isLoading: isLoadingUsers } = userListAllUserReports({
    page: '1',
    per: '3'
  });
  const { data: companies, isLoading: isLoadingCompanies } = userListAllCompanyReports({
    page: '1',
    per: '3'
  });
  const { data: projects, isLoading: isLoadingProjects } = userListAllProjectReports({
    page: '1',
    per: '3'
  });

  const handleSelectionChange = (selectedIds: string[]) => {
    console.log('Selected IDs:', selectedIds);
  };

  const companiesColumns: ResponsiveTableColumnsProps<AccessReportCompany>[] = [
    {
      key: 'name',
      label: 'Empresa',
      sortable: true,
      cell: (data) => (data['name'].length > 70 ? data['name'].slice(0, 70) + '...' : data['name'])
    },
    {
      key: 'document',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['document'])
    },
    {
      key: 'total_access',
      label: 'Total de acessos',
      sortable: true
    },
    {
      key: 'total_user',
      label: 'Total de usuários',
      sortable: true
    },
    {
      key: 'total_order',
      label: 'Total de pedidos',
      sortable: true
    },
    {
      key: 'integration',
      label: 'Integração',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) =>
            router.push(`${ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_COMPANIES}/${data.id}`)
        }
      ]
    }
  ];

  const usersColumns: ResponsiveTableColumnsProps<AccessReportUser>[] = [
    {
      key: 'name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'company.name',
      label: 'Empresa',
      sortable: true,
      cell: (data) =>
        data['company']['name'].length > 70
          ? data['company']['name'].slice(0, 70) + '...'
          : data['company']['name']
    },
    {
      key: 'role',
      label: 'Perfil',
      sortable: true
    },
    {
      key: 'updated_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'total_access',
      label: 'Total de acessos',
      sortable: true,
      cell: (data) => `${data['total_access']}`
    },
    {
      key: 'created_at',
      label: 'Criação',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_USERS}/${data.id}`)
        }
      ]
    }
  ];

  const ordersColumns: ResponsiveTableColumnsProps<AccessReportProject>[] = [
    {
      key: 'title',
      label: 'Pedido',
      sortable: true,
      cell: (data) =>
        data['title'].length > 70 ? data['title'].slice(0, 70) + '...' : data['title']
    },
    {
      key: 'company.name',
      label: 'Empresa',
      sortable: true,
      cell: (data) =>
        data['company']['name'].length > 70
          ? data['company']['name'].slice(0, 70) + '...'
          : data['company']['name']
    },
    {
      key: 'total_access',
      label: 'Total de acessos',
      sortable: true
    },

    {
      key: 'updated_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'view',
          label: 'Ver',
          icon: () => <ViewIcon />,
          action: (data) => router.push(`${ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_ORDERS}/${data.id}`)
        }
      ]
    }
  ];

  return {
    usersColumns,
    filtersAccess,
    filtersOrder,
    companiesColumns,
    ordersColumns,
    isLoadingUsers,
    isLoadingProjects,
    isLoadingCompanies,
    projects:
      projects?.map((project) => ({
        ...project,
        updated_at: project?.logs[0]?.created_at ?? project.updated_at
      })) ?? [],
    users,
    companies,
    accessGrafic: filtersAccess.type
      ? filtersAccess.type === 'month'
        ? combineDataWithMonth(access.chart)
        : combineDataWithDay(access.chart, filtersAccess.month?.startAt, filtersAccess.month?.endAt)
      : combineDataWithYears(access.chart),

    graficOrders: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(order.chart)
        : combineDataWithDay(order.chart, filtersOrder.month?.startAt, filtersOrder.month?.endAt)
      : combineDataWithYears(order.chart),

    handleSelectionChange,

    setFilterOrder,
    setFilterAccess
  };
}

interface DataItem {
  period: string;
  count: number;
}

interface CombinedItem {
  period: string;
  count: number;
}

export const combineDataWithYears = (data: DataItem[]): CombinedItem[] => {
  const years = ['2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'];

  return years.map((year) => {
    const foundData = data?.find((item) => item.period.toString() === year);

    return {
      period: year,
      count: foundData ? foundData.count : null
    };
  });
};

export const combineDataWithMonth = (data: DataItem[]): CombinedItem[] => {
  const months = [
    'Jan',
    'Fev',
    'Mar',
    'Abr',
    'Mai',
    'Jun',
    'Jul',
    'Ago',
    'Set',
    'Out',
    'Nov',
    'Dez'
  ];

  return months.map((month, index) => {
    const foundData = data?.find((item) => Number(item.period) === index + 1);

    return {
      period: month ?? null,
      count: foundData ? foundData.count : null
    };
  });
};

export const combineDataWithDay = (
  data: DataItem[],
  startAt: string,
  endAt: string
): CombinedItem[] => {
  const startDate = moment(startAt);
  const endDate = moment(endAt);

  const daysInRange = [];

  for (let d = startDate.clone(); d.isSameOrBefore(endDate); d.add(1, 'days')) {
    daysInRange.push(d.date());
  }

  return daysInRange.map((day) => {
    const foundData = data?.find((item) => Number(item.period) === day);

    return {
      period: String(day),
      count: foundData ? foundData.count : null
    };
  });
};

export function getAccessReportParams(filtersAccess: FilterChart) {
  const startAt =
    filtersAccess.type === 'month'
      ? filtersAccess?.year?.startAt
      : filtersAccess.month?.id &&
        moment(filtersAccess.month?.startAt)
          .year(Number(filtersAccess?.year?.id))
          .format('YYYY-MM-DD');

  const endAt =
    filtersAccess.type === 'month'
      ? filtersAccess?.year?.endAt
      : filtersAccess.month?.id &&
        moment(filtersAccess.month?.endAt)
          .year(Number(filtersAccess?.year?.id))
          .format('YYYY-MM-DD');

  return {
    startAt,
    endAt
  };
}
