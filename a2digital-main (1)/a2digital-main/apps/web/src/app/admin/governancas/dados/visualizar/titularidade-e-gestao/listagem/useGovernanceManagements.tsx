import { useState } from 'react';

import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useGovernanceById,
  useHistoryGovernanceDocumentDownload
} from '@/hooks/useGovernances';
import type { Governance, HistoryManagement } from '@/schemas/Governance';
import { EHistoryCategories } from '@/services/GovernanceService';
import { EManagementProfiles, dateFormatted, getDocumentTitle } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export const useGovernanceManagements = (id: string) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [profile, setProfile] = useState<{ id: string; title?: string }>(null);

  const { data: governance = {} as Governance } = useGovernanceById(id);
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);
  const { data: historyManagements = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.MANAGEMENT,
    governance.id,
    {
      created_at: 'desc'
    }
  );

  const handleDownloadDocuments = async (row: HistoryManagement) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryManagement>[] = [
    {
      key: 'term_start_date',
      label: 'Data de entrada',
      sortable: true,
      cell: (data) =>
        data['term_start_date'] ? dateFormatted(new Date(data['term_start_date'])) : '-'
    },
    {
      key: 'term_end_date',
      label: 'Data de Saída',
      sortable: true,
      cell: (data) => (data['term_end_date'] ? dateFormatted(new Date(data['term_end_date'])) : '-')
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      styles: { textAlign: 'center' }
    },
    {
      filter: true,
      key: 'profile',
      label: 'Perfil',
      sortable: true
    },
    {
      key: 'name',
      label: 'Nome',
      sortable: true
    },
    {
      key: 'cnpj',
      label: 'CNPJ',
      sortable: true,
      cell: (data) => (data['cnpj'] ? cnpjFormatter(data['cnpj']) : '-')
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

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = historyManagements
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        'Data de entrada': data['term_start_date']
          ? dateFormatted(new Date(data['term_start_date']))
          : '-',
        'Data de Saída': data['term_end_date']
          ? dateFormatted(new Date(data['term_end_date']))
          : '-',
        Perfil: data['profile'],
        Nome: data['name'],
        CNPJ: data['cnpj'] ? cnpjFormatter(data['cnpj']) : '-',
        Status: data['status']
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Titularidade_e_Gestão');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de Titularidade e Gestão',
          'Histórico_de_Titularidade_e_Gestão'
        );
    }

    setSelectedRows([]);

    setShowExportModal(false);
  }

  const filteredManagements = historyManagements.filter((historyManagement) => {
    const matchesProfile = profile ? historyManagement.profile === profile?.title : true;

    return matchesProfile;
  });

  return {
    profile,
    columns,
    isLoading,
    governance,
    selectedRows,
    showExportModal,
    data: filteredManagements,

    setProfile,
    setSelectedRows,
    setShowExportModal,

    handleExportTable,
    profiles: [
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
    ]
  };
};
