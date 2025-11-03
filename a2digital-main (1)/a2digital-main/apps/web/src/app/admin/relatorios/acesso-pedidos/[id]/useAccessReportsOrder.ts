import { useMediaQuery } from '@/hooks/useMediaQuery';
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
  useGetByProjectIdAccessReportsChart,
  useGetByProjectIdCompleteReportsChart,
  useGetByProjectIdLogs
} from '@/hooks/useAccessReports';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export function useAccessReportsOrder() {
  const params = useParams();
  const id = params.id as string;
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);

  const { data: project } = useGetByProjectIdCompleteReportsChart(id);

  const { data: orders, isLoading } = useGetByProjectIdLogs(id, '1', '99999');
  const { data: chart } = useGetByProjectIdAccessReportsChart(id, {
    event: 'PROJECT_VIEW',
    type: filtersOrder.type ?? 'year',
    ...getAccessReportParams(filtersOrder)
  });
  const ordersColumns: ResponsiveTableColumnsProps<object>[] = [
    {
      key: 'user_name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'created_at',
      label: 'Primeiro acesso',
      sortable: true,
      cell: (data) => moment(data['created_at']).format('DD/MM/YYYY')
    },
    {
      key: 'updated_at',
      label: 'Último acesso',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    }
  ];

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const data = orders
      .filter((order) => (selectedOrderIds.length ? selectedOrderIds.includes(order.id) : true))
      .map((order) => ({
        Nome: order.user_name,
        'Primeiro acesso': moment(order.created_at).format('DD/MM/YYYY'),
        'Último acesso': moment(order.updated_at).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(data, 'A2_Pedido_Acessos');

        break;
      case 'PDF':
        await downloadPDF(data, 'Pedido Acessos', 'A2_Pedido_Acessos');

        break;
      default:
        break;
    }
  }

  return {
    chart,
    orders,
    project,
    isLoading,
    filtersOrder,
    ordersColumns,

    setSelectedOrderIds,
    setFilterOrder,
    handleExportTable,

    graficOrders: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(chart.chart)
        : combineDataWithDay(chart.chart, filtersOrder.month?.startAt, filtersOrder.month?.endAt)
      : combineDataWithYears(chart.chart)
  };
}
