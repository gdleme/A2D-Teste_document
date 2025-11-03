import { useBranchUpdate } from './useBranchUpdate';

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
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function BranchUpdate({
  governanceId,
  cnpj
}: { readonly governanceId: string; readonly cnpj: string }) {
  const { columns, data, ...state } = useBranchUpdate(governanceId);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          rows={data}
          numberOfRows={5}
          columns={columns}
          isLoading={state.tableIsLoading}
          onSelectionChange={(value) => state.handleSelected(value[0])}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyBranch.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>Filiais</GovernanceIncludeHeader>
          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyBranch?.created_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              value={state.historyBranch.created_by_user?.name}
              containerClassName="governance-text-field"
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyBranch?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyBranch?.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                value={state.historyBranch?.edited_by_user?.name}
                containerClassName="governance-text-field"
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyBranch.created_at)}
              onChange={(operatedAt) => state.handleChange('created_at', operatedAt)}
            />
            <GovernanceTextField
              height={40}
              label="CNPJ"
              maxLength={18}
              disabled={true}
              onChange={() => {}}
              containerStyles={{ flex: 1 }}
              containerClassName="governance-text-field"
              value={cnpjFormatter(state.historyBranch.cnpj)}
            />
            <GovernanceTextField
              height={40}
              label="Nire"
              containerStyles={{ flex: 2 }}
              value={state.historyBranch.nire}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('nire', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceTextField
              height={40}
              label="Endereço"
              containerStyles={{ flex: 1.5 }}
              value={state.historyBranch.street_address}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('street_address', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="Complemento"
              containerStyles={{ flex: 1 }}
              value={state.historyBranch.complement}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('complement', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="CEP"
              maxLength={9}
              containerStyles={{ width: 150 }}
              value={cepFormatter(state.historyBranch.zip_code)}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('zip_code', event.target.value)}
            />
            <div className="autocomplete-input" style={{ width: 200 }}>
              <Autocomplete
                label="País"
                options={state.countries}
                value={state.historyBranch.country}
                onChange={(value) => state.handleChange('country', value)}
              />
            </div>
            <div className="autocomplete-input" style={{ width: 120 }}>
              <Autocomplete
                label="Estado"
                options={state.states}
                value={state.historyBranch.state}
                onChange={(value) => state.handleChange('state', value)}
              />
            </div>
            <div className="autocomplete-input" style={{ width: 200 }}>
              <Autocomplete
                label="Cidade"
                value={state.historyBranch?.city}
                onChange={(value) => state.handleChange('city', value)}
                options={
                  state.cities.filter(
                    (city) => city['state']['id'] === state.historyBranch.state?.id
                  ) ?? null
                }
              />
            </div>
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            maxFiles={0}
            disabled={state.disabled()}
            historyId={state.historyBranch.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.BRANCHES}
            queryKey={['addresses', 'governance', governanceId]}
            documents={state.historyBranch.document ? [state.historyBranch.document] : []}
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
