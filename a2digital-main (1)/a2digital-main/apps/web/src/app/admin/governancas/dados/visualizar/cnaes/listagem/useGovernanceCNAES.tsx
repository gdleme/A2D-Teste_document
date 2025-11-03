import { useState } from 'react';

import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useHistoryGovernanceDocumentDownload } from '@/hooks/useGovernances';
import type { GetGovernance, HistoryCnae } from '@/schemas/Governance';
import { dateFormatted, getDocumentTitle } from '@/utils';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export const useGovernanceCNAES = (governance: GetGovernance, historyCnaes: HistoryCnae[]) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const handleDownloadDocuments = async (row: HistoryCnae) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryCnae>[] = [
    {
      key: 'updated_at',
      label: 'Data de Alteração',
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
      label: 'Descrição completa',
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

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = historyCnaes
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        'Data de Alteração': dateFormatted(new Date(data.updated_at)),
        Código: data['code'],
        'Descrição completa': data['cnae']
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_CNAES');

        break;
      case 'PDF':
        await downloadPDF(formatData, 'Histórico de CNAES', 'Histórico_de_CNAES');
    }

    setSelectedRows([]);

    setShowExportModal(false);
  }

  return {
    columns,
    selectedRows,
    showExportModal,

    setSelectedRows,
    setShowExportModal,

    handleExportTable
  };
};
