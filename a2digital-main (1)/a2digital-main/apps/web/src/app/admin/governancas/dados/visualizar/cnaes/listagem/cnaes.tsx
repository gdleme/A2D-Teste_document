'use client';

import { useRouter } from 'next/navigation';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { useGovernanceCNAES } from '@/app/admin/governancas/dados/visualizar/cnaes/listagem/useGovernanceCNAES';
import { BackIcon } from '@/components/Icon/Icons';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import type { GetGovernance, HistoryCnae } from '@/schemas/Governance';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function GovernanceCNAES({
  governance,
  historyCnaes = []
}: { governance: GetGovernance; historyCnaes: HistoryCnae[] }) {
  const router = useRouter();
  const { columns, showExportModal, handleExportTable, setSelectedRows, setShowExportModal } =
    useGovernanceCNAES(governance, historyCnaes);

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
        handleExporTable={handleExportTable}
        setShowExportModal={setShowExportModal}
        title="Histórico de alteração do CNAE - Classificação Nacional das Atividades Econômicas "
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          rows={historyCnaes}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
