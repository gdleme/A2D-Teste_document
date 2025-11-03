import { useAddressUpdate } from './useAddressUpdate';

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

interface AddressUpdateProps {
  cnpj: string;
  governanceId: string;
}

export function AddressUpdate({ governanceId, cnpj }: AddressUpdateProps) {
  const { columns, data, ...state } = useAddressUpdate(governanceId, cnpj);

  return (
    <>
      <NewCard style={{ padding: 20 }}>
        <ResponsiveTable
          columns={columns}
          rows={data}
          numberOfRows={5}
          isLoading={state.tableIsLoading}
          onSelectionChange={(value) => state.handleSelected(value[0])}
        />
      </NewCard>

      <RenderConditional conditional={!!state.historyAddress.id}>
        <NewCard style={{ padding: 20 }}>
          <GovernanceIncludeHeader onClose={state.handleClear}>Endereço</GovernanceIncludeHeader>
          <GovernanceIncludeInputs>
            <GovernanceDatePicker
              disabled={true}
              onChange={() => {}}
              label="Data da registro"
              value={new Date(state.historyAddress?.operated_at)}
            />
            <GovernanceTextField
              height={40}
              disabled={true}
              label="Responsável"
              onChange={() => {}}
              containerStyles={{ flex: 1.5 }}
              value={state.historyAddress.created_by_user?.name}
              containerClassName="governance-text-field"
            />
          </GovernanceIncludeInputs>

          <RenderConditional conditional={!!state.historyAddress?.edited_by_user?.id}>
            <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
              <GovernanceDatePicker
                disabled={true}
                onChange={() => {}}
                label="Data da edição"
                value={new Date(state.historyAddress?.edited_at)}
              />
              <GovernanceTextField
                height={40}
                disabled={true}
                label="Responsável"
                onChange={() => {}}
                containerStyles={{ flex: 1.5 }}
                value={state.historyAddress?.edited_by_user?.name}
                containerClassName="governance-text-field"
              />
            </GovernanceIncludeInputs>
          </RenderConditional>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={new Date(state.historyAddress.operated_at)}
              onChange={(operatedAt) => state.handleChange('operated_at', operatedAt)}
            />
            <GovernanceTextField
              height={40}
              label="Endereço"
              containerStyles={{ flex: 1.5 }}
              value={state.historyAddress.street_address}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('street_address', event.target.value)}
            />
            <GovernanceTextField
              height={40}
              label="Complemento"
              containerStyles={{ flex: 1 }}
              value={state.historyAddress.complement}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('complement', event.target.value)}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceTextField
              height={40}
              label="CEP"
              maxLength={9}
              containerStyles={{ width: 250 }}
              value={cepFormatter(state.historyAddress.zip_code)}
              containerClassName="governance-text-field"
              onChange={(event) => state.handleChange('zip_code', event.target.value)}
            />
            <div className="autocomplete-input" style={{ flex: 1 }}>
              <Autocomplete
                label="País"
                options={state.countries}
                value={state.historyAddress.country}
                onChange={(value) => state.handleChange('country', value)}
              />
            </div>
            <div className="autocomplete-input" style={{ flex: 1 }}>
              <Autocomplete
                label="Estado"
                options={state.states}
                value={state.historyAddress.state}
                onChange={(value) => state.handleChange('state', value)}
              />
            </div>
            <div className="autocomplete-input" style={{ flex: 1 }}>
              <Autocomplete
                label="Cidade"
                value={state.historyAddress?.city}
                onChange={(value) => state.handleChange('city', value)}
                options={
                  state.cities.filter(
                    (city) => city['state']['id'] === state.historyAddress.state?.id
                  ) ?? null
                }
              />
            </div>
          </GovernanceIncludeInputs>

          <GovernanceIncludeUpdateFooter
            cnpj={cnpj}
            disabled={state.disabled()}
            historyId={state.historyAddress.id}
            onClick={() => state.setShowModal(true)}
            category={EGovernanceCategories.ADDRESS}
            queryKey={['addresses', 'governance', governanceId]}
            documents={state.historyAddress.document ? [state.historyAddress.document] : []}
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
