'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import * as Styled from './styles';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { BackIcon, DownloadIcon } from '@/components/Icon/Icons';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload
} from '@/hooks/useGovernances';
import type { GetGovernance, HistoryShareCapital } from '@/schemas/Governance';
import { EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted, getDocumentTitle } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { currencyFormatter } from '@/utils/currencyFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Props {
  governance: GetGovernance;
}
export function GovernanceShareCapitals({ governance }: Props) {
  const router = useRouter();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const { data: historyShareCapitals = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.SHARE_CAPITAL,
    governance.id,
    {
      created_at: 'desc'
    }
  );

  const handleDownloadDocuments = async (row: HistoryShareCapital) => {
    setSelectedDocument(getDocumentTitle(row.document.url));

    historyGovernanceDocumentDownload.mutate({
      category: 'address',
      documentId: row.document.idNav,
      cnpj: governance.cnpj
    });
  };

  const columns: ResponsiveTableColumnsProps<HistoryShareCapital>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'share_capital_type',
      label: 'Tipo',
      sortable: true,
      renderCell: (data) => (
        <div>
          {data['share_capital_type'] === 'POSITIVE' ? (
            <Styled.PositiveType>Positivo</Styled.PositiveType>
          ) : (
            <Styled.NegativeType>Negativo</Styled.NegativeType>
          )}
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Valor da Operação',
      sortable: true,
      cell: ({ amount }) => currencyFormatter(amount)
    },
    {
      key: 'stock',
      label: 'Ações /Quotas',
      sortable: true,
      cell: ({ stock }) => currencyFormatter(stock ?? 0)
    },
    {
      key: 'holded_stock',
      label: 'Ações /Quotas em tesouraria',
      sortable: true,
      cell: (data) => currencyFormatter(data['holded_stock'] ?? 0)
    },
    {
      key: 'updated_stock',
      label: 'Capital Social  Atualizado',
      sortable: true,
      cell: (data) => currencyFormatter(data['updated_stock'])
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
    const formatData = historyShareCapitals
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        Data: dateFormatted(new Date(data.updated_at)),
        Tipo: data.share_capital_type,
        'Valor da Operação': currencyFormatter(data['amount']),
        'Ações /Quotas': currencyFormatter(data['stock'] ?? 0),
        'Ações /Quotas em tesouraria': currencyFormatter(data['holded_stock'] ?? 0),
        'Capital Social Atualizado': currencyFormatter(data['updated_stock'])
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_alteração_de_Capital_Social');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de alteração de Capital Social',
          'Histórico_de_alteração_de_Capital_Social'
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
        title="Histórico de alteração de Capital Social"
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          isLoading={isLoading}
          rows={historyShareCapitals}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
