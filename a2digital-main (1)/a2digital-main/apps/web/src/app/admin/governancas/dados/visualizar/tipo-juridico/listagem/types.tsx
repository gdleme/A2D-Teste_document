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
import type { GetGovernance, HistoryNireAndCompanyType } from '@/schemas/Governance';
import { dateFormatted, getDocumentTitle } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Props {
  governance: GetGovernance;
  historyNireAndCompanyTypes: HistoryNireAndCompanyType[];
}
export function GovernanceNireAndCompanyType({
  governance,
  historyNireAndCompanyTypes = []
}: Props) {
  const router = useRouter();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const handleDownloadDocuments = async (row: HistoryNireAndCompanyType) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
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

  async function handleExporTable(type: 'PDF' | 'CSV') {
    const formatData = historyNireAndCompanyTypes
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        Data: dateFormatted(new Date(data.updated_at)),
        'Tipo Jurídico': data.company_type,
        'NIRE - Nº de Identificação do Registro de Empresa': data.nire
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_alteração_de_Tipo_Jurídico');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de alteração de Tipo Jurídico',
          'Histórico_de_alteração_de_Tipo_Jurídico'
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
        title="Histórico de alteração de Tipo Jurídico"
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={historyNireAndCompanyTypes}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
