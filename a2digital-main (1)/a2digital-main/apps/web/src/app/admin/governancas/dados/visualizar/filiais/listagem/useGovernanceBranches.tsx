import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { AnchorIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useUser } from '@/hooks/useUser';
import type { User } from '@/schemas';
import type { HistoryBranch } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';
import { dateFormatted } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Select {
  id: string;
  name?: string;
  title?: string;
}

export const useGovernanceBranches = (historyBranches: HistoryBranch[]) => {
  const router = useRouter();
  const { user = {} as User } = useUser();
  const [uf, setUF] = useState<Select>(null);
  const [cnpj, setCNPJ] = useState<Select>(null);
  const [city, setCity] = useState<Select>(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const { data: cities = [] } = useCities();
  const { data: countrys = [] } = useCountries();
  const { data: states = [] } = useStates(
    countrys.find((item) => item.name.toLowerCase() === 'BRASIL'.toLowerCase())?.id
  );

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = historyBranches
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        'Data de Abertura': dateFormatted(new Date(data['created_at'])),
        'Data de Fechamento': dateFormatted(new Date(data['created_at'])),
        CNPJ: cnpjFormatter(data['cnpj']),
        'Razão Social': data['legal_name'],
        Estado: data['state']['name'],
        Cidade: data['city']['name'],
        Endereço: data['street_address']
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_filiais');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Histórico de filiais', 'Histórico_de_filiais');

        break;
    }

    setSelectedRows([]);

    setShowExportModal(false);
  }

  const columns: ResponsiveTableColumnsProps<HistoryBranch>[] = [
    {
      sortable: true,
      key: 'created_at',
      label: 'Data de Abertura',
      cell: (data) => dateFormatted(new Date(data['created_at']))
    },
    {
      sortable: true,
      key: 'created_at',
      label: 'Data de Fechamento',
      cell: () => '-'
    },
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => cnpjFormatter(data['cnpj'])
    },
    {
      sortable: true,
      key: 'legal_name',
      label: 'Razão Social',
      cell: (data) =>
        data?.legal_name
          ? data.legal_name.length > 35
            ? data?.legal_name?.slice(0, 35) + '...'
            : data?.legal_name
          : '#'
    },
    {
      label: 'UF',
      sortable: true,
      key: 'state.name',
      cell: (data) => data['state']['name']
    },
    {
      sortable: true,
      label: 'Cidade',
      key: 'city.name',
      cell: (data) => data['city']['name']
    },
    {
      sortable: true,
      label: 'Endereço',
      key: 'street_address',
      cell: (data) =>
        data['street_address'].length > 35
          ? data['street_address'].slice(0, 35) + '...'
          : data['street_address']
    },
    {
      key: 'actions',
      label: 'Ações',
      actions: [
        {
          key: 'branch',
          label: 'Ver Filiais',
          visible: (data) => data.is_governance,
          action: (data) =>
            router.push(
              (user.type === 'A2'
                ? ROUTERS.GOVERNANCE.ADMIN_VIEW
                : ROUTERS.GOVERNANCE.CUSTOMER_VIEW) +
                '/' +
                data['id']
            ),
          icon: () => <AnchorIcon />
        }
      ]
    }
  ];

  const filteredHistoryBranches = historyBranches
    .filter((historyBranche) => {
      const matchesCnpj = cnpj
        ? historyBranche.cnpj.replace(/\D/g, '') === cnpj.title.replace(/\D/g, '')
        : true;
      const matchesCity = city ? historyBranche.city?.name === city.name : true;
      const matchesUF = uf ? historyBranche.state?.name === uf.name : true;

      return matchesCnpj && matchesCity && matchesUF;
    })
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return {
    uf,
    city,
    cnpj,
    states,
    columns,
    selectedRows,
    showExportModal,
    selectedDocument,
    data: filteredHistoryBranches,

    setUF,
    setCNPJ,
    setCity,
    setSelectedRows,
    setShowExportModal,
    setSelectedDocument,

    handleExportTable,
    cities: cities.filter((item) => item.state.id === uf?.id),
    cnpjs: historyBranches.map((item) => ({ id: item.id, title: cnpjFormatter(item.cnpj) }))
  };
};
