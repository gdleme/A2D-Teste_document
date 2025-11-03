import moment from 'moment';
import { useEffect, useState } from 'react';

import { DownloadIcon } from '@/components/Icon/Icons';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useHistoryGovernanceDocumentDownload,
  useListGovernanceHistoryLicenses
} from '@/hooks/useGovernances';
import { useSearchParamsHandler } from '@/hooks/useSearchParamsHandler';
import type { CustomerGovernanceLicense } from '@/schemas/Governance';
import { dateFormatted } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Select {
  id: string;
  title?: string;
}

export const useListHistoryLicenses = (searchParams: object) => {
  const [selectedRows, setSelectedRows] = useState([]);

  const [searchCNPJ, setSearchCNPJ] = useState<Select>(null);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [cityAndState, setCityAndState] = useState<Select>(null);
  const [searchStatus, setSearchStatus] = useState<Select>(null);
  const [governanceParentCNPJ, setGovernanceParentCNPJ] = useState<Select>(null);

  const { updateSearchParams } = useSearchParamsHandler();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);
  const { data: historyGovernanceLicense = [], isLoading: isLoadingHistoryGovernanceLicense } =
    useListGovernanceHistoryLicenses({});

  useEffect(() => {
    if (searchParams['cnpj']) {
      const data = historyGovernanceLicense.find(
        (item) => item.governance.cnpj === searchParams['cnpj']?.replace(/\D/g, '')
      );

      if (data) {
        setSearchCNPJ({ id: data.governance.id, title: cnpjFormatter(data.governance.cnpj) });
      }
    }

    if (searchParams['city-and-state']) {
      const data = historyGovernanceLicense.find(
        (item) =>
          item.governance.city.name + '/' + item.governance.state.name ===
          searchParams['city-and-state']
      );

      if (data) {
        setCityAndState({
          id: data.governance.city.id,
          title: data.governance.city.name + '/' + data.governance.state.name
        });
      }
    }
  }, [historyGovernanceLicense]);

  const status = (data: CustomerGovernanceLicense) => {
    const expiredAt = data['expired_at'] ?? new Date();

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = data.days_before_notification.reverse();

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
        <Status variant={statusVariant} children={statusText} />
      </div>
    );
  };

  const handleDownloadDocuments = async (row: CustomerGovernanceLicense) => {
    for await (const document of row.documents) {
      setSelectedDocument(document.title);

      await historyGovernanceDocumentDownload.mutateAsync({
        category: 'licenses',
        documentId: document.id,
        cnpj: row.governance.cnpj
      });
    }
  };

  const columns: ResponsiveTableColumnsProps<CustomerGovernanceLicense>[] = [
    {
      key: 'title',
      label: 'Licença ou  Alvará',
      sortable: true,
      filter: true,
      cell: (data) =>
        data['title'].length > 70 ? data['title'].slice(0, 70) + '...' : data['title']
    },
    {
      key: 'governance.cnpj',
      label: 'CNPJ',
      sortable: true,
      filter: true,
      cell: (data) => cnpjFormatter(data['governance']['cnpj'])
    },
    {
      key: 'governance.title',
      label: 'Razão Social',
      cell: (data) => data['governance']['title']
    },
    {
      sortable: true,
      label: 'Data de Emissão',
      key: 'operated_at',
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
      renderCell: status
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
          visible: (row) => row.documents.length > 0
        }
      ]
    }
  ];

  const statusText = (data: CustomerGovernanceLicense) => {
    const expiredAt = data['expired_at'] ?? new Date();

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = data.days_before_notification.reverse();
    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);

    return data['status']
      ? 'Protocolo realizado'
      : isExpired
        ? 'Inactive'
        : isExpiringSoon
          ? 'Ativo. Vencimento próximo'
          : 'Active';
  };

  async function handleExporTable(type: 'PDF' | 'CSV') {
    const formatData = historyGovernanceLicense
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        'Licença ou  Alvará': data.title,
        CNPJ: cnpjFormatter(data['governance']['cnpj']),
        'Razão Social': data['governance']['title'],
        'Data de Emissão': dateFormatted(new Date(data['operated_at'])),
        Vencimento: data['expired_at'] ? dateFormatted(new Date(data['expired_at'])) : '#',
        Status: statusText(data)
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Licenças_e_Alvarás');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de Licenças e Alvarás',
          'Histórico_de_Licenças_e_Alvarás'
        );

        break;
    }
    setSelectedRows([]);

    setShowExportModal(false);
  }

  const cnpjs: { id: string; title: string }[] = [];
  const citiesAndStates: { id: string; title: string }[] = [];
  const governanceParentCnpjs: { id: string; title: string }[] = [];

  historyGovernanceLicense.forEach((historyLicense) => {
    const cnpj = historyLicense.governance.cnpj;
    const city = historyLicense.governance.city;
    const state = historyLicense.governance.state;

    const governanceParentCnpj = historyLicense.governance.governanceParent?.cnpj;

    if (!citiesAndStates.some((item) => item.title === city.name + '/' + state.name)) {
      citiesAndStates.push({ id: historyLicense.id, title: city.name + '/' + state.name });
    }

    if (
      !governanceParentCnpjs.some(
        (item) => item.title.replace(/\D/g, '') === governanceParentCnpj?.replace(/\D/g, '')
      )
    ) {
      if (governanceParentCnpj) {
        governanceParentCnpjs.push({
          id: historyLicense.id,
          title: cnpjFormatter(governanceParentCnpj)
        });
      }
    }

    if (!cnpjs.some((item) => item.title.replace(/\D/g, '') === cnpj.replace(/\D/g, ''))) {
      cnpjs.push({ id: historyLicense.governance.id, title: cnpjFormatter(cnpj) });
    }
  });

  const filteredLicenses = historyGovernanceLicense.filter((item) => {
    const cnpj = item.governance.cnpj.replace(/\D/g, '');
    const governanceParentCnpj = item.governance.governanceParent?.cnpj?.replace(/\D/g, '');

    const city = item.governance.city;
    const state = item.governance.state;
    const cityAndStateName = city.name + '/' + state.name;

    const expiredAt = item['expired_at'] ?? new Date();
    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = item.days_before_notification.reverse();
    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);
    const status = item['status']
      ? 'Protocolada'
      : isExpired
        ? 'Inactive'
        : isExpiringSoon
          ? 'Ativo. Vencimento próximo'
          : 'Active';

    const matchesStatus = searchStatus
      ? status.toLocaleLowerCase() === searchStatus.id.toLocaleLowerCase()
      : true;
    const matchesCnpj = searchCNPJ ? cnpj === searchCNPJ.title.replace(/\D/g, '') : true;
    const matchesCityAndState = cityAndState ? cityAndStateName === cityAndState.title : true;
    const matchesGovernanceParentCnpj = governanceParentCNPJ
      ? governanceParentCnpj === governanceParentCNPJ.title.replace(/\D/g, '')
      : true;

    return matchesCnpj && matchesGovernanceParentCnpj && matchesStatus && matchesCityAndState;
  });

  function handleChange(type: string, value: Select) {
    if (type === 'cnpj') {
      setSearchCNPJ(value);

      return updateSearchParams({ cnpj: value?.title }, { scroll: false });
    }

    if (type === 'status') {
      return setSearchStatus(value);
    }
  }

  return {
    cnpjs,
    columns,
    searchCNPJ,
    searchStatus,
    cityAndState,
    showExportModal,
    citiesAndStates,
    governanceParentCNPJ,
    governanceParentCnpjs,
    historyGovernanceLicense,
    isLoadingHistoryGovernanceLicense,

    setSearchCNPJ,
    setCityAndState,
    setSelectedRows,
    setSearchStatus,

    handleChange,
    handleExporTable,
    setShowExportModal,
    data: filteredLicenses,
    setGovernanceParentCNPJ,
    status: [
      { id: 'active', title: 'Ativo' },
      { id: 'inactive', title: 'Inativo' },
      { id: 'protocolada', title: 'Protocolo Realizado' },
      { id: 'Ativo. Vencimento próximo', title: 'Ativo. Vencimento próximo.' }
    ]
  };
};
