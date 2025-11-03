import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryNireAndCompanyType } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { useState } from 'react';
import { toast } from 'react-toastify';

export const useCompanyTypeAndNireUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyNireAndCompanyType, setHistoryNireAndCompanyType] = useState(
    {} as HistoryNireAndCompanyType
  );

  const { data = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.COMPANY_TYPE_AND_NIRE,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryNireAndCompanyType) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.SHARE_CAPITAL
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryNireAndCompanyType>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'company_type',
      label: 'Tipo Jurídico',
      sortable: true
    },
    {
      key: 'nire',
      label: 'NIRE - Nº de Identificação do Registro de Empresa',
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

  function handleSelected(rowId: string) {
    setHistoryNireAndCompanyType(data.find((row) => rowId == row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryNireAndCompanyType((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (
      !historyNireAndCompanyType.operated_at ||
      !historyNireAndCompanyType.company_type ||
      !historyNireAndCompanyType.nire
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyNireAndCompanyType.id };
    data['nire'] = historyNireAndCompanyType['nire'];
    data['nire_id'] = historyNireAndCompanyType['id'];
    data['operated_at'] = historyNireAndCompanyType['operated_at'];
    data['company_type'] = historyNireAndCompanyType['company_type'];
    data['company_type_id'] = historyNireAndCompanyType['history_company_type_id'];

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.JURIDICAL_NATURE },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['nire-company-type', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);
          toast.error('Erro ao salvar o tipo jurídico ou nire.');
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
    historyNireAndCompanyType,
    tableIsLoading: isLoading,
    setHistoryNireAndCompanyType,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryNireAndCompanyType({} as HistoryNireAndCompanyType)
  };
};
