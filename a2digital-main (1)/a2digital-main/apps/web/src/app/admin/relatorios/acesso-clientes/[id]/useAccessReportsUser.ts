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
import { useFindLogsByUserId, useGetByUserIdReportsChart } from '@/hooks/useAccessReports';
import { useUserById } from '@/hooks/useUser';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export function useAccessReportsUser() {
  const params = useParams();
  const id = params.id as string;
  const { user } = useUserById(id);
  const [selectedOrder, setSelectedOrder] = useState([]);
  const [selectedAccess, setSelectedAccess] = useState([]);
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);
  const [filtersAccess, setFilterAccess] = useState<FilterChart>({} as FilterChart);

  const { data: access } = useGetByUserIdReportsChart(id, {
    event: 'LOGIN',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersAccess)
  });
  const { data: order } = useGetByUserIdReportsChart(id, {
    event: 'PROJECT_VIEW',
    type: filtersOrder.type,
    ...getAccessReportParams(filtersOrder)
  });

  const { data: accessLogs, isLoading: isLoadingAccessLogs } = useFindLogsByUserId(id, {
    event: 'LOGIN',
    page: '1',
    per: '9999'
  });
  const { data: orderLogs, isLoading: isLoadingOrderLogs } = useFindLogsByUserId(id, {
    event: 'PROJECT_VIEW',
    page: '1',
    per: '9999'
  });

  const accessColumns: ResponsiveTableColumnsProps<unknown>[] = [
    {
      key: 'created_at',
      label: 'Data',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'count',
      label: 'Acessos',
      sortable: true
    }
  ];

  const ordersColumns = [
    {
      key: 'project_name',
      label: 'Pedido',
      sortable: true
    },
    {
      key: 'updated_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    }
  ];

  const countAccessLogsRepeatedDates = accessLogs.reduce((acc, log) => {
    const date = moment(log.updated_at).format('YYYY-MM-DD');

    if (acc[date]) {
      acc[date]++;
    } else {
      acc[date] = 1;
    }

    return acc;
  }, {});

  const uniqueLogsByDate = accessLogs.reduce((acc, log) => {
    const logDate = moment(log.updated_at).format('YYYY-MM-DD');

    if (!acc[logDate]) {
      acc[logDate] = { ...log, count: countAccessLogsRepeatedDates[logDate] || 0 };
    }

    return acc;
  }, {});

  const logsWithoutDuplicates: any[] = Object.values(uniqueLogsByDate);

  async function handleExportAccessTable(type: 'PDF' | 'CSV') {
    const formatData = logsWithoutDuplicates
      .filter((log) => (selectedAccess.length ? selectedAccess.includes(log.id) : true))
      .map((log) => ({
        Data: moment(log.created_at).format('DD/MM/YYYY'),
        Acessos: log.count
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Usuários_Acessos');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Usuários Acessos', 'A2_Usuários_Acessos');

        break;
    }
  }

  async function handleExportOrderTable(type: 'PDF' | 'CSV') {
    const formatData = orderLogs
      .filter((log) => (selectedOrder.length ? selectedOrder.includes(log.id) : true))
      .map((log) => ({
        Pedido: log.project_name,
        'Último acesso': moment(log.updated_at).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Usuários_Pedidos');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Usuários Pedidos', 'A2_Usuários_Pedidos');

        break;
    }
  }

  return {
    user,
    access,
    order,
    orderLogs,
    isLoadingOrderLogs,
    isLoadingAccessLogs,
    accessLogs: logsWithoutDuplicates,
    filtersAccess,
    filtersOrder,
    accessColumns,
    ordersColumns,

    setFilterOrder,
    setFilterAccess,
    setSelectedOrder,
    setSelectedAccess,
    handleExportOrderTable,
    handleExportAccessTable,
    names: user?.name?.split(' ') ?? [],

    accessGrafic: filtersAccess.type
      ? filtersAccess.type === 'month'
        ? combineDataWithMonth(access.chart)
        : combineDataWithDay(access.chart, filtersAccess.month?.startAt, filtersAccess.month?.endAt)
      : combineDataWithYears(access.chart),

    graficOrders: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(order.chart)
        : combineDataWithDay(order.chart, filtersOrder.month?.startAt, filtersOrder.month?.endAt)
      : combineDataWithYears(order.chart)
  };
}
