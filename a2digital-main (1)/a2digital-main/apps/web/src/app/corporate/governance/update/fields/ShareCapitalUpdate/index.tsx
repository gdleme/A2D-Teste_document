import React from 'react';

import { useShareCapitalUpdate } from './useShareCapitalUpdate';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeUpdateFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmGovernanceUpdateModal } from '@/components/Modals/ConfirmModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard } from '@/components/ui/ContainerLayout';
import { EGovernanceCategories } from '@/services/GovernanceService';

export function ShareCapitalUpdate({
  governanceId,
  cnpj
}: { readonly governanceId: string; readonly cnpj: string }) {
  const { data, columns, ...state } = useShareCapitalUpdate(governanceId, cnpj);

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

      <RenderConditional conditional={!!state.historyShareCapital.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>
            Capital Social
          </GovernanceIncludeHeader>
          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyShareCapital.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              value={state.historyShareCapital.created_by_user?.name}
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyShareCapital?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyShareCapital.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                containerClassName="governance-text-field"
                value={state.historyShareCapital.edited_by_user?.name}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>
          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyShareCapital.operated_at)}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <div className="autocomplete-input" style={{ minWidth: 200 }}>
              <Autocomplete
                label="Tipo"
                options={state.shareCapitalTypes}
                onChange={(value) => state.handleChange('share_capital_type', value?.id)}
                value={
                  state.shareCapitalTypes.find(
                    (item) => item.id === state.historyShareCapital.share_capital_type
                  ) ?? null
                }
              />
            </div>
            <GovernanceTextField
              height={40}
              label="Valor"
              containerStyles={{ width: 200 }}
              containerClassName="governance-text-field"
              value={String(state.historyShareCapital.amount)}
              onChange={(event) => state.handleChange('amount', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="Ações em Tesouraria"
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              value={String(state.historyShareCapital.holded_stock ?? 0)}
              onChange={(event) => state.handleChange('holded_stock', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="Ações"
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              value={String(state.historyShareCapital.stock ?? 0)}
              onChange={(event) => state.handleChange('stock', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            historyId={state.historyShareCapital.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.SHARE_CAPITAL}
            queryKey={['share-capital', 'governance', governanceId]}
            documents={
              state.historyShareCapital.document ? [state.historyShareCapital.document] : []
            }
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
