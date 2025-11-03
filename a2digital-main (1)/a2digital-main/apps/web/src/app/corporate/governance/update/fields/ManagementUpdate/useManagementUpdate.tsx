import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryManagement } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { EManagementProfiles, dateFormatted } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { useState } from 'react';
import { toast } from 'react-toastify';

const managementProfileList = [
  {
    id: EManagementProfiles.SOCIO,
    title: 'Sócio'
  },
  {
    id: EManagementProfiles.SOCIO_ADMINISTRADOR,
    title: 'Sócio - Administrador'
  },
  {
    id: EManagementProfiles.DIRETOR,
    title: 'Diretor'
  }
];
export const useManagementUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyManagement, setHistoryManagement] = useState({} as HistoryManagement);
  const { data = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.MANAGEMENT,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryManagement) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj: cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.LEGAL_NAME
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryManagement>[] = [
    {
      key: 'updated_at',
      label: 'Data de Entrada',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['created_at']))
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true
    },
    {
      key: 'leave_date',
      sortable: true,
      label: 'Data de Saída',
      cell: (data) => (data['leave_date'] ? dateFormatted(new Date(data['leave_date'])) : '#')
    },
    {
      key: 'profile',
      sortable: true,
      label: 'Perfil'
    },
    {
      key: 'name',
      sortable: true,
      label: 'Razão Social'
    },
    {
      key: 'cnpj',
      sortable: true,
      label: 'CNPJ',
      cell: (data) => (data['cnpj'] ? cnpjFormatter(data['cnpj']) : '#')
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
    setHistoryManagement(data.find((row) => value === row.id.toString()) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryManagement((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (!historyManagement.name || !historyManagement.operated_at || !historyManagement.profile) {
      return true;
    }

    if (
      (managementProfileList.find((profile) => profile.title === historyManagement['profile'])
        .id === EManagementProfiles.DIRETOR &&
        !historyManagement.term_end_date) ||
      !historyManagement.term_start_date
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyManagement.id };

    data['name'] = historyManagement['name'];
    data['operated_at'] = historyManagement['operated_at'];
    data['profile'] = managementProfileList.find(
      (profile) => profile.title === historyManagement['profile']
    ).id;
    data['term_end_date'] =
      data['profile'] === EManagementProfiles.DIRETOR
        ? historyManagement['term_end_date']
        : undefined;
    data['term_start_date'] =
      data['profile'] === EManagementProfiles.DIRETOR
        ? historyManagement['term_start_date']
        : undefined;

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.MANAGEMENT },
      {
        onSuccess: () => {
          setShowModal(false);
          queryClient.invalidateQueries(['management', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);
          toast.error('Erro ao salvar a titularidade.');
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
    historyManagement,
    setHistoryManagement,
    managementProfileList,
    tableIsLoading: isLoading,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryManagement({} as HistoryManagement)
  };
};
