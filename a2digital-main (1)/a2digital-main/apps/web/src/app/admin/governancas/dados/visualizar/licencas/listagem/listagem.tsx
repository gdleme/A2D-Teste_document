'use client';

import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import * as Styled from './styles';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { BackIcon, DownloadIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { Status } from '@/components/Status';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload
} from '@/hooks/useGovernances';
import type {
  CustomerGovernanceLicense,
  GetGovernance,
  HistoryLicense
} from '@/schemas/Governance';
import { EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { cnpjFormatter } from '@/utils/cnpjFormatter';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

interface Props {
  governance: GetGovernance;
}
export function GovernanceHistoryLicenses({ governance }: Props) {
  const router = useRouter();

  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [search, setSearch] = useState<{ id: string; title?: string } | null>(null);

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload(selectedDocument);

  const { data: historyLicenses = [], isLoading } = useGetFieldHistoryGovernance(
    EHistoryCategories.LICENSE,
    governance.id,
    {
      created_at: 'desc'
    }
  );

  const handleDownloadDocuments = async (row: HistoryLicense) => {
    for await (const document of row.documents) {
      setSelectedDocument(document.title);

      await historyGovernanceDocumentDownload.mutateAsync({
        category: 'licenses',
        documentId: document.id,
        cnpj: governance.cnpj
      });
    }
  };

  const status = (data: CustomerGovernanceLicense) => {
    const expiredAt = data['expired_at'] ?? new Date();

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = data['days_before_notification']?.length
      ? data['days_before_notification'].reverse()
      : [];

    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);

    const isProtocolada = data['status'] === 'Protocolada';

    const statusVariant = isProtocolada
      ? 'primary'
      : isExpired
        ? 'disabled'
        : isExpiringSoon
          ? 'off'
          : 'primary';

    const statusText = isProtocolada
      ? 'Protocolo realizado'
      : isExpired
        ? 'Inactive'
        : isExpiringSoon
          ? 'Ativo. Vencimento próximo'
          : 'Active';

    return (
      <div style={{ width: 150 }}>
        <Status variant={statusVariant} children={statusText} />
      </div>
    );
  };

  const statusText = (row: HistoryLicense) => {
    const expiredAt = row.expired_at;

    const isExpired = moment().isAfter(expiredAt);
    const [, ...days] = row.days_before_notification.reverse();

    const isExpiringSoon =
      !isExpired && days.some((day) => moment(expiredAt).diff(moment(), 'days') <= day);

    return isExpired ? 'Expirada' : isExpiringSoon ? 'Ativo. Vencimento próximo' : 'Ativo';
  };

  const columns: ResponsiveTableColumnsProps<HistoryLicense>[] = [
    {
      key: 'updated_at',
      label: 'Data',
      sortable: true,
      cell: (data) => dateFormatted(new Date(data['updated_at']))
    },
    {
      key: 'title',
      label: 'Licença',
      sortable: true,
      filter: true,
      cell: (data) => (data.title.length > 40 ? data.title.slice(0, 40) + '...' : data.title)
    },
    {
      key: 'institution.title',
      label: 'Órgão de governo',
      sortable: true,
      filter: true,
      cell: (data) =>
        data['institution']['title'].length > 40
          ? data['institution']['title'].slice(0, 40) + '...'
          : data['institution']['title']
    },
    {
      key: 'operated_at',
      label: 'Emissão',
      sortable: true,
      filter: true,
      cell: (data) => dateFormatted(new Date(data['operated_at']))
    },
    {
      key: 'expired_at',
      label: 'Válida até',
      sortable: true,
      filter: true,
      cell: (data) => (data.expired_at ? dateFormatted(new Date(data['expired_at'])) : '#')
    },
    {
      key: 'status',
      label: 'Status',
      renderCell: status as any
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
          visible: (row) => row.documents.length > 0
        }
      ]
    }
  ];

  async function handleExporTable(type: 'PDF' | 'CSV') {
    const formatData = historyLicenses
      .filter((data) => (selectedRows.length ? selectedRows.includes(data.id) : true))
      .map((data) => ({
        Data: dateFormatted(new Date(data['updated_at'])),
        Licença: data.title,
        Emissão: dateFormatted(new Date(data['operated_at'])),
        'Válida até': dateFormatted(new Date(data['expired_at'])),
        Status: statusText(data)
      }));

    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Licenças_e_Alvarás');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de Licenças e Alvarás',
          'Histórico_de_Licenças_e_Alvarás'
        );

        break;
    }
    setSelectedRows([]);

    setShowExportModal(false);
  }

  const dates: { id: string; title: string }[] = [];
  const institutions: { id: string; title: string }[] = [];

  historyLicenses.forEach((historyLicense) => {
    const institution = historyLicense.institution.title;
    const expiredAt = dateFormatted(new Date(historyLicense['expired_at']));
    const operatedAt = dateFormatted(new Date(historyLicense['operated_at']));

    if (!dates.some((item) => item.title === operatedAt)) {
      dates.push({ id: historyLicense.id, title: operatedAt });
    }

    if (!dates.some((item) => item.title === expiredAt)) {
      dates.push({ id: historyLicense.id, title: expiredAt });
    }

    if (!institutions.some((item) => item.title === institution)) {
      institutions.push({ id: historyLicense.id, title: institution });
    }
  });

  const sortedLicenses = dates.sort((a, b) => {
    const dateA = new Date(a.title.split('/').reverse().join('/')); // Converte para o formato 'YYYY/MM/DD'
    const dateB = new Date(b.title.split('/').reverse().join('/'));

    return dateA.getTime() - dateB.getTime();
  });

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
        title="Histórico de Licenças e Alvarás"
        prependComponent={
          <Styled.PrependComponent>
            <div>
              <Autocomplete
                placeholder="Licença"
                options={historyLicenses}
                onChange={(value) => setSearch(value)}
              />
            </div>
            <div className="institution">
              <Autocomplete
                placeholder="Órgão"
                options={institutions}
                onChange={(value) =>
                  setSearch(historyLicenses.find((item) => value?.id === item.id))
                }
              />
            </div>
            <div className="date">
              <Autocomplete
                sortable={false}
                placeholder="Data"
                options={sortedLicenses}
                onChange={(value) =>
                  setSearch(historyLicenses.find((item) => value?.id === item.id))
                }
              />
            </div>
          </Styled.PrependComponent>
        }
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          isLoading={isLoading}
          rows={historyLicenses}
          searchTerm={search?.title}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
