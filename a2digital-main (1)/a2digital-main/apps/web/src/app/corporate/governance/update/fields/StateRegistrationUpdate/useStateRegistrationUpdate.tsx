import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryStateRegistration } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { useState } from 'react';
import { toast } from 'react-toastify';

const stateRegistrationStatuses = [
  { id: 'ACTIVE', title: 'Ativo' },
  { id: 'CLOSED', title: 'Fechado' },
  { id: 'SUSPENDED', title: 'Suspenso' },
  { id: 'NONE', title: 'Nenhum' }
];

export const useStateRegistrationUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyStateRegistration, setHistoryStateRegistration] = useState(
    {} as HistoryStateRegistration
  );

  const { data = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.STATE_REGISTRATION,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryStateRegistration) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.SHARE_CAPITAL
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryStateRegistration>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'state_registration',
      label: 'Inscrição Estadual',
      sortable: true
    },
    {
      key: 'status',
      label: 'Status',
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
    setHistoryStateRegistration(data.find((row) => rowId == row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryStateRegistration((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (
      !historyStateRegistration.operated_at ||
      !historyStateRegistration.status ||
      !historyStateRegistration.state_registration
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyStateRegistration.id };
    data['operated_at'] = historyStateRegistration['operated_at'];
    data['state_registration'] = historyStateRegistration['state_registration'];
    data['status'] = stateRegistrationStatuses.find(
      (item) => item.title === historyStateRegistration['status']
    ).id;

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.STATE_REGISTRATION },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['state-registrations', 'governance', governanceId]);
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
    historyStateRegistration,
    tableIsLoading: isLoading,
    stateRegistrationStatuses,
    setHistoryStateRegistration,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryStateRegistration({} as HistoryStateRegistration)
  };
};
