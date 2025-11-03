import { useState } from 'react';
import { toast } from 'react-toastify';

import * as Styled from './styles';

import { DownloadIcon } from '@/components/Icon/Icons';
import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import {
  useGetFieldHistoryGovernance,
  useHistoryGovernanceDocumentDownload,
  useUpdateFieldHistory
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { HistoryShareCapital } from '@/schemas/Governance';
import { EGovernanceCategories, EHistoryCategories } from '@/services/GovernanceService';
import { dateFormatted } from '@/utils';
import { currencyFormatter } from '@/utils/currencyFormatter';

const shareCapitalTypes = [
  {
    id: 'POSITIVE',
    title: 'Positiva'
  },
  {
    id: 'NEGATIVE',
    title: 'Negativa'
  }
];

export const useShareCapitalUpdate = (governanceId: string, cnpj: string) => {
  const [showModal, setShowModal] = useState(false);
  const [historyShareCapital, setHistoryShareCapital] = useState({} as HistoryShareCapital);

  const { data = [] } = useGetFieldHistoryGovernance(
    EHistoryCategories.SHARE_CAPITAL,
    governanceId,
    {
      created_at: 'desc'
    }
  );

  const updateFieldHistory = useUpdateFieldHistory();
  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const handleDownloadDocuments = async (row: HistoryShareCapital) => {
    historyGovernanceDocumentDownload.mutate({
      cnpj,
      documentId: row.document.idNav,
      category: EHistoryCategories.SHARE_CAPITAL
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

  function handleSelected(rowId: string) {
    setHistoryShareCapital(data.find((row) => rowId === row.id) ?? {});
  }

  function handleChange(key: string, value) {
    setHistoryShareCapital((prevState) => ({ ...prevState, [key]: value }));
  }

  function disabled() {
    if (
      !historyShareCapital.share_capital_type ||
      !historyShareCapital.operated_at ||
      !historyShareCapital.stock ||
      !historyShareCapital.holded_stock ||
      !historyShareCapital.amount
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = { id: historyShareCapital.id };
    data['stock'] = Number(historyShareCapital['stock']);

    data['amount'] = Number(historyShareCapital['amount']);

    data['operated_at'] = historyShareCapital['operated_at'];

    data['type'] = historyShareCapital['share_capital_type'];

    data['holded_stock'] = Number(historyShareCapital['holded_stock']);

    updateFieldHistory.mutate(
      { governanceId, data, option: EGovernanceCategories.SHARE_CAPITAL },
      {
        onSuccess: () => {
          setShowModal(false);

          queryClient.invalidateQueries(['share-capital', 'governance', governanceId]);
        },
        onError: () => {
          setShowModal(false);

          toast.error('Erro ao salvar a atualização do capital social.');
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
    shareCapitalTypes,
    historyShareCapital,
    isLoading: updateFieldHistory.isLoading,
    handleClear: () => setHistoryShareCapital({} as HistoryShareCapital)
  };
};
