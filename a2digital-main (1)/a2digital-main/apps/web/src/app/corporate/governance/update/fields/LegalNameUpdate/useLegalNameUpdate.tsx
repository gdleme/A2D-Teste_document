import { useState } from 'react';
import { toast } from 'react-toastify';

import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryLegalName } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';

const statusOptions = [
  { id: 'NULL', title: 'Nula' },
  { id: 'ACTIVE', title: 'Ativa' },
  { id: 'SUSPENDED', title: 'Suspensa' },
  { id: 'UNFIT', title: 'Inapta' },
  { id: 'ACTIVE_AND_NON_REGULAR', title: 'Ativa Não Regular' },
  { id: 'DEACTIVATED', title: 'Baixada' }
];

export const useLegalNameUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyLegalName, setHistoryLegalName] = useState({} as HistoryLegalName);
  const { data = [] } = useGetFieldHistoryGovernance(EHistoryCategories.LEGAL_NAME, governanceId, {
    created_at: 'desc'
  });

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryLegalName) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.LEGAL_NAME
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryLegalName>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true
    },
    {
      key: 'legal_name',
      label: 'Razão Social',
      sortable: true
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
          visible: (row) => row.document !== null
        }
      ]
    }
  ];

  function handleSelected(value: string) {
    setHistoryLegalName(data.find((row) => value === row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryLegalName((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (!historyLegalName.legal_name || !historyLegalName.operated_at || !historyLegalName.status) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyLegalName.id };
    data['legal_name'] = historyLegalName['legal_name'];

    data['operated_at'] = historyLegalName['operated_at'];

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.SOCIAL_REASON },
      {
        onSuccess: () => {
          setShowModal(false);

          queryClient.invalidateQueries(['legal-names', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);

          toast.error('Erro ao atualizar a razão social.');
        }
      }
    );

    const cnpjStatusData = { id: historyLegalName['history_cnpj_status_id'] };
    cnpjStatusData['operated_at'] = historyLegalName['operated_at'];

    cnpjStatusData['status'] = statusOptions.find(
      (item) => item.title === historyLegalName['status']
    ).id;

    updateFieldHistory.mutate(
      { governanceId, data: cnpjStatusData, option: EGovernanceCategories.CNPJ_STATUS },
      {
        onSuccess: () => {
          setShowModal(false);

          queryClient.invalidateQueries(['legal-names', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);

          toast.error('Erro ao atualizar a razão social.');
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
    statusOptions,
    handleSelected,
    historyLegalName,
    setHistoryLegalName,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryLegalName({} as HistoryLegalName)
  };
};
