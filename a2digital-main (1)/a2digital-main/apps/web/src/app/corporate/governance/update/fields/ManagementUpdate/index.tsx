import React from 'react';

import { useManagementUpdate } from './useManagementUpdate';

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
import { EManagementProfiles } from '@/utils';

export function ManagementUpdate({
  governanceId,
  cnpj
}: { readonly governanceId: string; readonly cnpj: string }) {
  const { columns, data, ...state } = useManagementUpdate(governanceId, cnpj);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          columns={columns}
          isLoading={state.tableIsLoading}
          rows={data}
          numberOfRows={5}
          onSelectionChange={(value) => state.handleSelected(value[0])}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyManagement.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>
            Titularidade e Gestão
          </GovernanceIncludeHeader>

          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyManagement.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              value={state.historyManagement.created_by_user?.name}
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyManagement?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyManagement.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                containerClassName="governance-text-field"
                value={state.historyManagement.edited_by_user?.name}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyManagement['operated_at'])}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <div className="autocomplete-input" style={{ minWidth: 250 }}>
              <Autocomplete
                label="Perfil"
                options={state.managementProfileList}
                onChange={(profile) => state.handleChange('profile', profile?.title ?? null)}
                value={
                  state.managementProfileList.find(
                    (item) => item.title === state.historyManagement['profile']
                  ) ?? null
                }
              />
            </div>
            <GovernanceTextField
              height={40}
              label="Nome"
              containerStyles={{ flex: 1 }}
              value={state.historyManagement['name']}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('name', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <RenderConditional
            conditional={
              state.managementProfileList.find(
                (item) => item.title === state.historyManagement['profile']
              )?.id === EManagementProfiles.DIRETOR
            }
          >
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                label="Data inicial do mandato se for o caso"
                className="governance-date-picker-management-date"
                value={new Date(state.historyManagement['term_start_date'])}
                onChange={(initialAt) => state.handleChange('term_start_date', initialAt)}
              />
              <GovernanceDatePicker
                label="Data final do mandato se for o caso"
                className="governance-date-picker-management-date"
                value={new Date(state.historyManagement['term_end_date'])}
                onChange={(endAt) => state.handleChange('term_end_date', endAt)}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            historyId={state.historyManagement.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.MANAGEMENT}
            queryKey={['management', 'governance', governanceId]}
            documents={state.historyManagement.document ? [state.historyManagement.document] : []}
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
