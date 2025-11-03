import React from 'react';

import { useCnaeUpdate } from './useCnaeUpdate';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeUpdateFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { ConfirmGovernanceUpdateModal } from '@/components/Modals/ConfirmModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard } from '@/components/ui/ContainerLayout';
import { EGovernanceCategories } from '@/services/GovernanceService';

export function CnaeUpdate({
  governanceId,
  cnpj
}: { readonly governanceId: string; readonly cnpj: string }) {
  const { columns, data, ...state } = useCnaeUpdate(governanceId, cnpj);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          columns={columns}
          rows={data}
          numberOfRows={5}
          onSelectionChange={(value) => state.handleSelected(value[0])}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyCnae.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>
            CNAES - Classificação Nacional de Atividades Econômicas
          </GovernanceIncludeHeader>

          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyCnae.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              value={state.historyCnae.created_by_user?.name}
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyCnae?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyCnae.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                containerClassName="governance-text-field"
                value={state.historyCnae.edited_by_user?.name}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyCnae.operated_at)}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <GovernanceTextField
              height={40}
              label="Código"
              value={state.historyCnae.code}
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('code', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="Título"
              value={state.historyCnae.cnae}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('cnae', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            historyId={state.historyCnae.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.CNAE}
            queryKey={['cnaes', 'governance', governanceId]}
            documents={state.historyCnae.document ? [state.historyCnae.document] : []}
          />

          <ConfirmGovernanceUpdateModal
            open={state.showModal}
            isLoading={state.isLoading}
            onSubmit={state.handleSubmit}
            onClose={() => state.setShowModal(false)}
            value="Confirma a edição no registro de governança ?"
          />
        </NewCard>
      </RenderConditional>
    </>
  );
}
