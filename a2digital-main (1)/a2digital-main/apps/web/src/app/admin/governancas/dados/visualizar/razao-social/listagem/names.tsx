'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { BackIcon, DownloadIcon } from '@/components/Icon/Icons';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import { useHistoryGovernanceDocumentDownload } from '@/hooks/useGovernances';
import type { GetGovernance, HistoryLegalName } from '@/schemas/Governance';
import { dateFormatted, getDocumentTitle } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Props {
  governance: GetGovernance;
  historyLegalNames: HistoryLegalName[];
}
export function GovernanceLegalNames({ governance, historyLegalNames = [] }: Props) {
  const router = useRouter();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const handleDownloadDocuments = async (row: HistoryLegalName) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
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

  async function handleExporTable(type: 'PDF' | 'CSV') {
    const formatData = historyLegalNames
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        Data: dateFormatted(new Date(data.updated_at)),
        Status: data.status,
        'Razão Social': data.legal_name
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Alteração_de_Status_e_Razão_Social');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de Alteração de Status e Razão Social',
          'Histórico_de_Alteração_de_Status_e_Razão_Social'
        );

        break;
    }

    setSelectedRows([]);

    setShowExportModal(false);
  }

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>Governança Societária</NewTitle>
        <NewDescription>
          Veja aqui todos os dados relacionados à empresa. Clique nos títulos em destaque para para
          ver o histórico de alterações.
        </NewDescription>
        <ContainerCountList>
          {cnpjFormatter(governance.cnpj) + ' - ' + governance.legal_name}
        </ContainerCountList>
      </NewCard>

      <GovernanceHeader
        showExportModal={showExportModal}
        handleExporTable={handleExporTable}
        setShowExportModal={setShowExportModal}
        title="Histórico de Alteração de Status e Razão Social"
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={historyLegalNames}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
