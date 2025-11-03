import moment from 'moment';
import { useState } from 'react';
import { toast } from 'react-toastify';

import { DownloadIcon } from '@/components/Icon/Icons';
import { Status } from '@/components/Status';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { useListLicenseTypes } from '@/hooks/useLicenseType';
import { queryClient } from '@/providers';
import type { HistoryLicense } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';

export const useLicenseUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyLicense, setHistoryLicense] = useState({} as HistoryLicense);

  const { data = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.LICENSE,
    governanceId,
    {
      created_at: 'desc'
    }
  );
  const { data: licenses } = useListLicenseTypes({ page: 1, limit: 9999999 });

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryLicense) => {
    for await (const document of row.documents) {
      await historyGovernanceDocumentDownload.mutateAsync({
        category: 'licenses',
        documentId: document.id,
        cnpj
      });
    }
  };

  const status = (row: HistoryLicense) => {
    const expiredAt = row.expired_at;

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = row.days_before_notification.reverse();

    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);

    const statusVariant = isExpired ? 'disabled' : isExpiringSoon ? 'off' : 'primary';

    const statusText = isExpired
      ? 'Expirada'
      : isExpiringSoon
        ? 'Ativo. Vencimento próximo'
        : 'Ativo';

    return (
      <div style={{ width: 150 }}>
        <Status variant={statusVariant} children={statusText} />
      </div>
    );
  };

  const columns: ResponsiveTableColumnsProps<HistoryLicense>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'title',
      label: 'Licença',
      sortable: true,
      filter: true
    },
    {
      key: 'institution.title',
      label: 'Órgão de governo',
      sortable: true,
      filter: true,
      cell: (data) => data['institution']['title']
    },
    {
      key: 'operated_at',
      label: 'Emissão',
      sortable: true,
      filter: true,
      cell: (data) => dateFormatted(new Date(data['operated_at']))
    },
    {
      key: 'expired_at',
      label: 'Válida até',
      sortable: true,
      filter: true,
      cell: (data) => dateFormatted(new Date(data['expired_at']))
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

  function handleSelected(rowId: string) {
    setHistoryLicense(data.find((row) => rowId == row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryLicense((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (!historyLicense.operated_at || !historyLicense.expired_at || !historyLicense.title) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyLicense.id };
    data['expired_at'] = historyLicense['expired_at'];

    data['operated_at'] = historyLicense['operated_at'];

    data['license_id'] = licenses.data.find((item) => item.title === historyLicense['title']).id;

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.LICENSES },
      {
        onSuccess: () => {
          setShowModal(false);

          queryClient.invalidateQueries(['licenses', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);

          toast.error('Erro ao salvar a atualização do Inscrição Estadual.');
        }
      }
    );
  }

  return {
    data,
    columns,
    disabled,
    showModal,
    setShowModal,
    handleChange,
    handleSubmit,
    handleSelected,
    historyLicense,
    setHistoryLicense,
    tableIsLoading: isLoading,
    licenses: licenses?.data ?? [],
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryLicense({} as HistoryLicense)
  };
};
