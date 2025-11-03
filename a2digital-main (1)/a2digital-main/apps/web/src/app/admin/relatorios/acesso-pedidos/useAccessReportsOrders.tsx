import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  type FilterChart,
  combineDataWithDay,
  combineDataWithMonth,
  combineDataWithYears,
  getAccessReportParams
} from '../utils';

import { ViewIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetAllProjectCompleteReports,
  useGetProjectReportsChart,
  userListAllProjectReports
} from '@/hooks/useAccessReports';
import { useDebounce } from '@/hooks/useDebounce';
import { ROUTERS } from '@/schemas/Routes';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export function useAccessReportsOrders() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const debounce = useDebounce(search, 300);
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);

  const { data } = useGetProjectReportsChart({
    type: filtersOrder.type,
    ...getAccessReportParams(filtersOrder)
  });
  const { data: order } = useGetAllProjectCompleteReports();

  const { data: projects, isLoading } = userListAllProjectReports({
    page: '1',
    per: '9999',
    q: debounce
  });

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

  const ordersColumns: ResponsiveTableColumnsProps<object>[] = [
    {
      key: 'title',
      label: 'Pedido',
      sortable: true
    },
    {
      key: 'company.name',
      label: 'Empresa',
      sortable: true,
      cell: (data) => data['company']['name']
    },
    {
      key: 'created_at',
      label: 'Último acesso',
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
          action: (data) =>
            router.push(`${ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_ORDERS}/${data['id']}`)
        }
      ]
    }
  ];

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = projects
      .filter((order) => (selectedOrders.length ? selectedOrders.includes(order.id) : true))
      .map((order) => ({
        Pedido: `#${order.title}`,
        Empresa: order.company.name,
        'Último acesso': moment(order.created_at).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Pedidos');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Pedidos', 'A2_Pedidos');

        break;
    }
  }

  return {
    order,
    data,
    filtersOrder,
    projects:
      projects?.map((project) => ({
        ...project,
        updated_at: project?.logs[0]?.created_at ?? project.updated_at
      })) ?? [],
    isLoading,
    ordersColumns,

    graficAccess,

    graficOrders: filtersOrder.type
      ? filtersOrder.type === 'month'
        ? combineDataWithMonth(data.chart)
        : combineDataWithDay(data.chart, filtersOrder.month?.startAt, filtersOrder.month?.endAt)
      : combineDataWithYears(data.chart),
    setSearch,
    setFilterOrder,
    setSelectedOrders,
    handleExportTable
  };
}
