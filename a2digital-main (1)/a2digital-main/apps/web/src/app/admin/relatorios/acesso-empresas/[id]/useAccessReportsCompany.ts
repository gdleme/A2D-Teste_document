import moment from 'moment';
import { useParams } from 'next/navigation';
import { useState } from 'react';

import {
  type FilterChart,
  combineDataWithDay,
  combineDataWithMonth,
  combineDataWithYears,
  getAccessReportParams
} from '../../utils';

import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetByCompanyIdAccessReportsChart,
  useGetByCompanyIdCompleteReportsChart,
  useGetByCompanyIdLogs
} from '@/hooks/useAccessReports';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

const graficAccess = [
  {
    name: '2016',
    uv: 1000
  },
  {
    name: '2017',
    uv: 2000
  },
  {
    name: '2018',
    uv: 3000
  },
  {
    name: '2019',
    uv: 6000
  },
  {
    name: '2020',
    uv: 5000
  },
  {
    name: '2021',
    uv: 6000
  },
  {
    name: '2022',
    uv: 7000
  },
  {
    name: '2023',
    uv: 8000
  },
  {
    name: '2024',
    uv: 2000
  }
];
export function useAccessReportsCompany() {
  const { md } = useMediaQuery();
  const params = useParams();
  const id = params.id as string;
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);
  const [filtersAccess, setFilterAccess] = useState<FilterChart>({} as FilterChart);

  const { data: orders, isLoading: isLoadingOrders } = useGetByCompanyIdLogs(id, {
    page: '1',
    per: '9999',
    type: 'ORDER'
  });
  const { data: company } = useGetByCompanyIdCompleteReportsChart(id);
  const { data: accessLogs } = useGetByCompanyIdAccessReportsChart(id, {
    event: 'LOGIN',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersAccess)
  });
  const { data: orderLogs } = useGetByCompanyIdAccessReportsChart(id, {
    event: 'PROJECT_VIEW',
    type: filtersOrder.type,
    ...getAccessReportParams(filtersOrder)
  });
  const { data: users, isLoading: isLoadingUsers } = useGetByCompanyIdLogs(id, {
    page: '1',
    per: '99',
    type: 'USER'
  });

  const usersColumns: ResponsiveTableColumnsProps<object>[] = [
    {
      key: 'name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'total_access',
      label: 'Acessos',
      sortable: true
    },
    {
      key: 'created_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    }
  ];

  const ordersColumns: ResponsiveTableColumnsProps<object>[] = [
    {
      key: 'name',
      label: 'Pedido',
      sortable: true,
      styles: md ? undefined : { width: 300, flex: 'none' }
    },
    {
      key: 'total_access',
      label: 'Acessos',
      sortable: true
    },
    {
      key: 'created_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    }
  ];

  const [selectedOrders, setSelectedOrders] = useState([]);

  async function handleExportOrderTable(type: 'PDF' | 'CSV') {
    const formatData = orders
      .filter((order) => (selectedOrders.length ? selectedOrders.includes(order.id) : true))
      .map((order) => ({
        Pedido: order.name,
        'Total acessos': order.total_access,
        'Último acesso': moment(order['updated_at']).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Empresa_Pedidos');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Empresa Pedidos', 'A2_Empresa_Pedidos');

        break;
    }
  }

  const [selectedUsers, setSelectedUsers] = useState([]);

  async function handleExportUserTable(type: 'PDF' | 'CSV') {
    const formatData = users
      .filter((user) => (selectedUsers.length ? selectedUsers.includes(user.id) : true))
      .map((user) => ({
        Nome: user.name,
        'Total acessos': user.total_access,
        'Último acesso': moment(user['updated_at']).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Empresa_Usuario');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Empresa Usuarios', 'A2_Empresa_Usuario');

        break;
    }
  }

  return {
    company,
    users,
    orders,
    orderLogs,
    filtersAccess,
    filtersOrder,
    setSelectedUsers,
    setSelectedOrders,
    handleExportUserTable,
    handleExportOrderTable,
    isLoadingUsers,
    accessLogs,
    isLoadingOrders,
    graficAccess,
    usersColumns,
    ordersColumns,
    setFilterAccess,
    setFilterOrder,
    accessGrafic: filtersAccess.type
      ? filtersAccess.type === 'month'
        ? combineDataWithMonth(accessLogs.chart)
        : combineDataWithDay(
            accessLogs.chart,
            filtersAccess.month?.startAt,
            filtersAccess.month?.endAt
          )
      : combineDataWithYears(accessLogs.chart),

    graficOrders: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(orderLogs.chart)
        : combineDataWithDay(
            orderLogs.chart,
            filtersOrder.month?.startAt,
            filtersOrder.month?.endAt
          )
      : combineDataWithYears(orderLogs.chart)
  };
}
