import moment from 'moment';
import { useState } from 'react';

import type { ResponsiveTableColumnsProps } from '@/components/Tables/ResponsiveTable/TableHead';
import type { HistoryStateRegistration } from '@/schemas/Governance';
import { downloadCSV, downloadPDF } from '@/utils/exportTable';

export const useGovernanceStateRegistration = (
  historyStateRegistration: HistoryStateRegistration[]
) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [showExportModal, setShowExportModal] = useState(false);

  const columns: ResponsiveTableColumnsProps<HistoryStateRegistration>[] = [
    {
      key: 'updated_at',
      label: 'Data de Alteração',
      sortable: true,
      cell: (data) => moment(data['updated_at']).format('DD/MM/YYYY')
    },
    {
      key: 'state_registration',
      label: 'Nº da inscrição',
      sortable: true
    },
    {
      key: 'status',
      label: 'Situação Cadastral',
      sortable: true
    },
    {
      key: 'tax_regime',
      label: 'Regime de tributação',
      sortable: true
    },
    {
      key: 'state_registration_type',
      label: 'Tipo de inscrição',
      sortable: true,
      cell: (data) =>
        String(data['state_registration_type']).length > 0 ? data['state_registration_type'] : '#'
    },
    {
      key: 'main_economic_activity',
      label: 'Atividade',
      sortable: true,
      styles: { maxWidth: 350 }
    }
  ];

  async function handleExportTable(type: 'PDF' | 'CSV') {
    const formatData = historyStateRegistration
      .filter((data) => (selectedRows.length ? selectedRows.includes(data['id']) : true))
      .map((data) => ({
        'Última Atualização': moment(data['updated_at']).format('DD/MM/YYYY'),
        'Nº da inscrição': data['state_registration'],
        'Situação Cadastral': data['status'],
        'Regime de tributação': data['tax_regime'],
        'Tipo de inscrição': data['state_registration_type'],
        Atividade: data['main_economic_activity']
      }));
    switch (type) {
      case 'CSV':
        await downloadCSV(formatData, 'Histórico_de_Inscrição_Estadual');

        break;
      case 'PDF':
        await downloadPDF(
          formatData,
          'Histórico de alteração da Inscrição Estadual',
          'Histórico_de_Inscrição_Estadual'
        );
    }
    setSelectedRows([]);

    setShowExportModal(false);
  }

  return { columns, showExportModal, setSelectedRows, setShowExportModal, handleExportTable };
};
