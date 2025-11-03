import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryPurpose } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { useState } from 'react';
import { toast } from 'react-toastify';

export const usePurposeUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyPurpose, setHistoryPurpose] = useState({} as HistoryPurpose);
  const { data = [] } = useGetFieldHistoryGovernance(EHistoryCategories.PURPOSE, governanceId, {
    created_at: 'desc'
  });

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryPurpose) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.LEGAL_NAME
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryPurpose>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'object_purpose',
      label: 'Objeto social',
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
    setHistoryPurpose(data.find((row) => value === row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryPurpose((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (!historyPurpose.operated_at || !historyPurpose.object_purpose) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyPurpose.id };

    data['operated_at'] = historyPurpose['operated_at'];
    data['object_purpose'] = historyPurpose['object_purpose'];

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.SOCIAL_PURPOSE },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['purpose', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);
          toast.error('Erro ao salvar a atualização do CNAE.');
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
    historyPurpose,
    setHistoryPurpose,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryPurpose({} as HistoryPurpose)
  };
};
