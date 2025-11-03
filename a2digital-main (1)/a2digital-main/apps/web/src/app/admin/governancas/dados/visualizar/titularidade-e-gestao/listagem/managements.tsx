'use client';

import { useRouter } from 'next/navigation';

import styles from './styles.module.css';
import { useGovernanceManagements } from './useGovernanceManagements';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

interface Props {
  searchParams: {
    id: string;
  };
}

export function GovernanceManagements({ searchParams }: Props) {
  const router = useRouter();
  const { columns, data, setSelectedRows, setShowExportModal, governance, isLoading, ...state } =
    useGovernanceManagements(searchParams.id);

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
          {governance?.cnpj && cnpjFormatter(governance?.cnpj) + ' - ' + governance?.legal_name}
        </ContainerCountList>
      </NewCard>

      <GovernanceHeader
        showExportModal={state.showExportModal}
        setShowExportModal={setShowExportModal}
        handleExporTable={state.handleExportTable}
        title="Histórico de Titularidade e Gestão"
        prependComponent={
          <div className={styles.container}>
            <div className={styles.status}>
              <Autocomplete
                placeholder="Perfil"
                value={state.profile}
                options={state.profiles}
                onChange={state.setProfile}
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
          isLoading={isLoading}
          onSelectionChange={setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
