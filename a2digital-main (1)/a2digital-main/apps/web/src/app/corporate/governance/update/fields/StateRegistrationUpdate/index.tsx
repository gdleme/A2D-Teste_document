import { useStateRegistrationUpdate } from './useStateRegistrationUpdate';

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

export function StateRegistrationUpdate({
  governanceId,
  cnpj
}: { governanceId: string; cnpj: string }) {
  const { columns, data, ...state } = useStateRegistrationUpdate(governanceId, cnpj);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          columns={columns}
          isLoading={state.tableIsLoading}
          rows={data}
          numberOfRows={5}
          onSelectionRow={state.handleSelected}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyStateRegistration.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>
            Inscrição estadual
          </GovernanceIncludeHeader>

          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyStateRegistration.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              containerClassName="governance-text-field"
              value={state.historyStateRegistration.created_by_user?.name}
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyStateRegistration?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyStateRegistration.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                containerClassName="governance-text-field"
                value={state.historyStateRegistration.edited_by_user?.name}
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyStateRegistration.operated_at)}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <div className="autocomplete-input" style={{ minWidth: 200 }}>
              <Autocomplete
                label="Status"
                options={state.stateRegistrationStatuses}
                value={
                  state.stateRegistrationStatuses.find(
                    (status) => status.title === state.historyStateRegistration.status
                  ) ?? null
                }
                onChange={(value) =>
                  state.handleChange(
                    'status',
                    state.stateRegistrationStatuses.find((status) => status.id === value?.id)
                      ?.title ?? null
                  )
                }
              />
            </div>
            <GovernanceTextField
              height={40}
              containerStyles={{ flex: 1 }}
              label="Nova Inscrição estadual"
              containerClassName="governance-text-field"
              value={state.historyStateRegistration.state_registration}
              onChange={(event) => state.handleChange('state_registration', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            historyId={state.historyStateRegistration.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.STATE_REGISTRATION}
            queryKey={['state-registrations', 'governance', governanceId]}
            documents={
              state.historyStateRegistration.document
                ? [state.historyStateRegistration.document]
                : []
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
