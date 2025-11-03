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
import type { GetGovernance, HistoryAddress } from '@/schemas/Governance';
import { dateFormatted, getDocumentTitle } from '@/utils';
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV } from '@/utils/exportTable';

interface Props {
  governance: GetGovernance;
  historyAddress: HistoryAddress[];
}
export function GovernanceAddresses({ governance, historyAddress = [] }: Props) {
  const router = useRouter();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const handleDownloadDocuments = async (row: HistoryAddress) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'legal-names',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryAddress>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'street_address',
      label: 'Logradouro e Nº',
      sortable: true
    },
    {
      key: 'complement',
      label: 'Complemento',
      sortable: true
    },
    {
      key: 'city.name',
      label: 'Cidade',
      sortable: true,
      cell: (data) => data['city']['name']
    },
    {
      key: 'state.name',
      label: 'Estado',
      sortable: true,
      cell: (data) => data['state']['name']
    },
    {
      key: 'country.name',
      label: 'País',
      sortable: true,
      cell: (data) => data['country']['name']
    },
    {
      key: 'zip_code',
      label: 'CEP',
      sortable: true,
      cell: (data) => cepFormatter(data['zip_code'])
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

  async function handleExporTable(_type: 'PDF' | 'CSV') {
    const formatData = historyAddress
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        Data: dateFormatted(new Date(data.updated_at)),
        'Logradouro e Nº': data.street_address,
        Complemento: data.complement,
        Cidade: data.city.name,
        Estado: data.state.name,
        País: data.country.name,
        CEP: cepFormatter(data.zip_code)
      }));
    await downloadCSV(formatData, 'Histórico_de_alteração_de_Endereço');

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
        hasExportPDF={false}
        showExportModal={showExportModal}
        handleExporTable={handleExporTable}
        setShowExportModal={setShowExportModal}
        title="Histórico de alteração de Endereço"
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={historyAddress}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
