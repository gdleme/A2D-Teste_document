import moment from 'moment';
import { useState } from 'react';

import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { useHistoryGovernanceDocumentDownload } from '@/hooks/useGovernances';
import type { GetGovernance, HistoryMunicipalRegistration } from '@/schemas/Governance';
import { getDocumentTitle } from '@/utils';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export const useGovernanceMunicipalRegistration = (
  governance: GetGovernance,
  historyMunicipalRegistration: HistoryMunicipalRegistration[]
) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const handleDownloadDocuments = async (row: HistoryMunicipalRegistration) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.id,
      cnpj: governance.cnpj
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryMunicipalRegistration>[] = [
    {
      key: 'updated_at',
      label: 'Última Atualização',
      sortable: true,
      styles: { minWidth: 170 },
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'status',
      label: 'Situação Cadastral',
      sortable: true,
      styles: { minWidth: 150 }
    },
    {
      key: 'counter_data',
      label: 'Dados do contador',
      sortable: true
    },
    {
      key: 'actions',
      label: 'Ações',
      sortable: false,
      styles: { minWidth: 100, textAlign: 'center' },
      actions: [
        {
          key: 'download',
          label: 'Downloads',
          icon: () => <DownloadIcon />,
          action: handleDownloadDocuments,
          visible: (row) => row['document'] !== null
        }
      ]
    }
  ];

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = historyMunicipalRegistration
      .filter((data) => (selectedRows.length ? selectedRows.includes(data['id']) : true))
      .map((data) => ({
        'Última Atualização': moment(data['updated_at']).format('DD/MM/YYYY'),
        'Situação Cadastral': data['status'],
        'Dados do contador': data['counter_data']
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Inscrição_Municipal');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de alteração da Inscrição Municipal',
          'Histórico_de_Inscrição_Municipal'
        );
    }

    setSelectedRows([]);

    setShowExportModal(false);
  }

  return { columns, showExportModal, setSelectedRows, setShowExportModal, handleExportTable };
};
