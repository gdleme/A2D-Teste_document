'use client';

import moment from 'moment';
import { useRouter } from 'next/navigation';

import { useGovernanceMunicipalRegistration } from './useGovernanceMunicipalRegistration';

import { GovernanceHeader } from '@/app/admin/governancas/components/GovernanceHeader';
import { RenderConditional } from '@/components';
import { BackIcon } from '@/components/Icon/Icons';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';
import type { GetGovernance, HistoryMunicipalRegistration } from '@/schemas/Governance';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

import './styles.css';

interface Props {
  governance: GetGovernance;
  historyMunicipalRegistrations?: HistoryMunicipalRegistration[];
}
export function GovernanceMunicipalRegistration({
  governance,
  historyMunicipalRegistrations = []
}: Props) {
  const router = useRouter();

  const historyMunicipalRegistration = historyMunicipalRegistrations.at(0) ?? null;

  const createdAt =
    historyMunicipalRegistration &&
    moment(historyMunicipalRegistration.created_at).format('DD/MM/YYYY');

  const { columns, showExportModal, ...state } = useGovernanceMunicipalRegistration(
    governance,
    historyMunicipalRegistrations
  );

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

      <RenderConditional conditional={!!governance.is_active_municipal_registration_at}>
        <NewCard style={{ padding: 20 }}>
          <p style={{ color: '#667085', fontSize: 14, fontWeight: '300' }}>
            Última atualização em{' '}
            {moment(governance.is_active_municipal_registration_at).format('DD/MM/YYYY')}
          </p>
        </NewCard>
      </RenderConditional>

      <GovernanceHeader
        titleStyle={{ flex: 'none' }}
        showExportModal={showExportModal}
        handleExporTable={state.handleExportTable}
        setShowExportModal={state.setShowExportModal}
        title="Histórico de alteração da Inscrição Municipal"
        prependComponent={
          <div className="governance-municipal-registration-container">
            <p>Nº {historyMunicipalRegistration?.municipal_registration ?? '#'} </p>{' '}
            <p style={{ marginLeft: 5 }}> de {createdAt}</p>
          </div>
        }
      />

      <NewCard style={{ padding: '20px' }}>
        <ResponsiveTable
          columns={columns}
          numberOfRows={15}
          checkBoxStyle={{ marginRight: 10 }}
          rows={historyMunicipalRegistrations}
          onSelectionChange={state.setSelectedRows}
        />
      </NewCard>
    </NewContainerLayout>
  );
}
