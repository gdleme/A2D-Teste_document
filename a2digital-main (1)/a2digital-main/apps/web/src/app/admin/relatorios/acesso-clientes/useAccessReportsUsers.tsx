import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  type FilterChart,
  combineDataWithDay,
  combineDataWithMonth,
  combineDataWithYears,
  getAccessReportParams
} from '../acesso-geral/useAccessReports';

import { ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useAccessReportsChart, userListAllUserReports } from '@/hooks/useAccessReports';
import { useDebounce } from '@/hooks/useDebounce';
import type { AccessReportUser } from '@/schemas/AccessReport';
import { ROUTERS } from '@/schemas/Routes';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export function useAccessReportsUsers() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const debounce = useDebounce(search, 300);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);
  const [filtersAccess, setFilterAccess] = useState<FilterChart>({} as FilterChart);

  const { data: access } = useAccessReportsChart({
    event: 'LOGIN',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersAccess)
  });
  const { data: order } = useAccessReportsChart({
    event: 'PROJECT_VIEW',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersOrder)
  });

  const { data: users, isLoading } = userListAllUserReports({
    page: '1',
    per: '99999',
    q: debounce
  });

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
      key: 'updatedAt',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'total_access',
      label: 'Total de acessos',
      sortable: true
    },
    {
      key: 'createdAt',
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

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = users
      .filter((user) => (selectedUsers.length ? selectedUsers.includes(user.id) : true))
      .map((user) => ({
        Nome: user.name,
        Empresa: user.company.name,
        Perfil: user.role,
        'Total de acessos': user.total_access,
        Criação: moment(user.created_at).format('DD/MM/YYYY'),
        'Último acesso': moment(user.updated_at).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Usuários');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Usuários', 'A2_Usuários');

        break;
    }
  }

  return {
    users,
    order,
    access,
    isLoading,
    filtersOrder,
    filtersAccess,

    usersColumns,

    setSearch,
    setFilterOrder,
    setFilterAccess,
    setSelectedUsers,

    handleExportTable,

    accessChart: filtersAccess.type
      ? filtersAccess.type === 'month'
        ? combineDataWithMonth(access.chart)
        : combineDataWithDay(access.chart, filtersAccess.month?.startAt, filtersAccess.month?.endAt)
      : combineDataWithYears(access.chart),

    orderChart: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(order.chart)
        : combineDataWithDay(order.chart, filtersOrder.month?.startAt, filtersOrder.month?.endAt)
      : combineDataWithYears(order.chart)
  };
}
