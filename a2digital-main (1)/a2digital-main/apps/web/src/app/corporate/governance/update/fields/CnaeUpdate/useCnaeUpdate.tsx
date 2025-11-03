import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryCnae } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { useState } from 'react';
import { toast } from 'react-toastify';

export const useCnaeUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyCnae, setHistoryCnae] = useState({} as HistoryCnae);
  const { data = [] } = useGetFieldHistoryGovernance(EHistoryCategories.CNAE, governanceId, {
    created_at: 'desc'
  });

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryCnae) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.LEGAL_NAME
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryCnae>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'code',
      label: 'Código',
      sortable: true
    },
    {
      key: 'cnae',
      label: 'CNAES',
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
    setHistoryCnae(data.find((row) => value === row.id.toString()) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryCnae((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (!historyCnae.code || !historyCnae.operated_at || !historyCnae.cnae) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyCnae.id };

    data['code'] = historyCnae['code'];
    data['title'] = historyCnae['cnae'];
    data['operated_at'] = historyCnae['operated_at'];

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.CNAE },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['cnaes', 'governance', governanceId]);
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
    historyCnae,
    setShowModal,
    handleChange,
    handleSubmit,
    handleSelected,
    setHistoryCnae,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryCnae({} as HistoryCnae)
  };
};
