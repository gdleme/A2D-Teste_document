'use client';

import { useRouter } from 'next/navigation';

import styles from './styles.module.css';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { useGovernanceBranches } from '@/app/admin/governancas/dados/visualizar/filiais/listagem/useGovernanceBranches';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import type { GetGovernance, HistoryBranch } from '@/schemas/Governance';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function GovernanceBranches({
  historyBranches,
  governance
}: { governance: GetGovernance; historyBranches: HistoryBranch[] }) {
  const router = useRouter();
  const { columns, data, cnpjs, cities, states, ...state } = useGovernanceBranches(historyBranches);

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
        title="Histórico de filiais"
        showExportModal={state.showExportModal}
        handleExporTable={state.handleExportTable}
        setShowExportModal={state.setShowExportModal}
        prependComponent={
          <div className={styles.container}>
            <div className={styles.cnpjs}>
              <Autocomplete
                options={cnpjs}
                value={state.cnpj}
                onChange={state.setCNPJ}
                placeholder="CNPJ"
              />
            </div>
            <div className={styles.states}>
              <Autocomplete
                options={states}
                value={state.uf}
                onChange={state.setUF}
                placeholder="UF"
              />
            </div>
            <div className={styles.cities}>
              <Autocomplete
                options={cities}
                value={state.city}
                placeholder="Cidade"
                onChange={state.setCity}
                disabled={state.uf === null}
              />
            </div>
          </div>
        }
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          rows={data}
          columns={columns}
          numberOfRows={15}
          checkBoxStyle={{ marginRight: 10 }}
          onSelectionChange={state.setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
