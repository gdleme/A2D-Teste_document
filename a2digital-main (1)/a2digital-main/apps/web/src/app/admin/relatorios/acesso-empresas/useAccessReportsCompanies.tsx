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
  useGetAllCompanyCompleteReports,
  useGetCompanyReportsChart,
  userListAllCompanyReports
} from '@/hooks/useAccessReports';
import { useDebounce } from '@/hooks/useDebounce';
import { ROUTERS } from '@/schemas/Routes';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export function useAccessReportsCompanies() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const debounce = useDebounce(search, 500);
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [filtersOrder, setFilterOrder] = useState<FilterChart>({} as FilterChart);
  const [filtersAccess, setFilterAccess] = useState<FilterChart>({} as FilterChart);

  const { data } = useGetAllCompanyCompleteReports();
  const { data: access } = useGetCompanyReportsChart({
    event: 'LOGIN',
    type: filtersAccess.type,
    ...getAccessReportParams(filtersAccess)
  });
  const { data: order } = useGetCompanyReportsChart({
    event: 'PROJECT_VIEW',
    type: filtersOrder.type,
    ...getAccessReportParams(filtersOrder)
  });
  const { data: companies, isLoading } = userListAllCompanyReports({
    page: '1',
    per: '9999',
    q: debounce
  });

  const companiesColumns: ResponsiveTableColumnsProps<object>[] = [
    {
      key: 'name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'document',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['document'])
    },
    {
      key: 'created_at',
      label: 'Último acesso',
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
          action: (data) =>
            router.push(`${ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_COMPANIES}/${data['id']}`)
        }
      ]
    }
  ];

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = companies
      .filter((company) =>
        selectedCompanies.length ? selectedCompanies.includes(company.id) : true
      )
      .map((company) => ({
        Nome: company.name,
        CNPJ: company.document,
        'Último acesso': moment(company['updated_at']).format('DD/MM/YYYY')
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'A2_Empresas');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Empresas', 'A2_Empresas');

        break;
    }
  }

  return {
    data,
    access,
    order,
    isLoading,
    filtersOrder,
    filtersAccess,
    companies: companies.map((company) => ({
      ...company,
      created_at: company?.logs[0]?.created_at ?? company.created_at
    })),
    companiesColumns,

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

    setSearch,
    setFilterOrder,
    setFilterAccess,
    setSelectedCompanies,
    handleExportTable
  };
}
