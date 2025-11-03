import { useState } from 'react';
import { toast } from 'react-toastify';

import { SuccessMessage } from '../SuccessMessage';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmGovernanceIncludeModal } from '@/components/Modals/ConfirmModal';
import { NewCard } from '@/components/ui/ContainerLayout';
import { useCities, useCountries, useStates } from '@/hooks/useAddress';
import { useIncludeDataField } from '@/hooks/useGovernances';
import type { Governance } from '@/schemas/Governance';
import { EGovernanceCategories } from '@/services/GovernanceService';
import { cepFormatter } from '@/utils/cepFormatter';

interface AddressComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  address: '',
  files: [],
  zipCode: '',
  city: null,
  state: null,
  country: null,
  complement: '',
  operatedAt: new Date()
};
export function AddressComponent({ handleClear, governance }: AddressComponentProps) {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(defaultValue);
  const [showModal, setShowModal] = useState(false);

  const { data: cities = [] } = useCities();
  const { data: countries = [] } = useCountries();
  const { data: states = [] } = useStates(form.country?.id);
  const includeDataField = useIncludeDataField<object>();

  const handleSubmit = () => {
    const data = {
      operated_at: form.operatedAt,
      city_id: form.city.id,
      address: form.address,
      complement: form.complement ?? null,
      zip_code: form.zipCode.replace(/\D/g, ''),
      document: form.files.length ? form.files[0] : undefined
    };
    includeDataField.mutate(
      { data, option: EGovernanceCategories.ADDRESS, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar o endereço.')
      }
    );
  };

  function disabled() {
    if (
      !form.address ||
      !form.operatedAt ||
      !form.state?.id ||
      !form.city?.id ||
      !form.country?.id ||
      !form.complement ||
      !form.zipCode
    ) {
      return true;
    }

    return false;
  }

  return (
    <NewCard style={{ padding: 20 }}>
      <RenderConditional conditional={success}>
        <SuccessMessage>
          Inclusão de dados com <span>sucesso!</span>
        </SuccessMessage>
      </RenderConditional>
      <GovernanceIncludeHeader onClose={handleClear}>Endereço</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <GovernanceTextField
          height={40}
          label="Endereço"
          disabled={success}
          value={form.address}
          containerStyles={{ flex: 1.5 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, address: event.target.value })}
        />
        <GovernanceTextField
          height={40}
          disabled={success}
          label="Complemento"
          value={form.complement}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, complement: event.target.value })}
        />
      </GovernanceIncludeInputs>

      <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
        <GovernanceTextField
          height={40}
          label="CEP"
          maxLength={9}
          disabled={success}
          value={form.zipCode}
          containerStyles={{ width: 250 }}
          containerClassName="governance-text-field"
          onChange={(event) =>
            setForm({
              ...form,
              zipCode: event.target.value ? cepFormatter(event.target.value) : undefined
            })
          }
        />
        <div className="autocomplete-input" style={{ flex: 1 }}>
          <Autocomplete
            disabled={success}
            label="País"
            options={countries}
            value={form.country}
            onChange={(country) => setForm({ ...form, country })}
          />
        </div>
        <div className="autocomplete-input" style={{ flex: 1 }}>
          <Autocomplete
            label="Estado"
            options={states}
            value={form.state}
            disabled={success}
            onChange={(state) => setForm({ ...form, state })}
          />
        </div>
        <div className="autocomplete-input" style={{ flex: 1 }}>
          <Autocomplete
            disabled={success}
            label="Cidade"
            value={form.city}
            onChange={(city) => setForm({ ...form, city })}
            options={cities.filter((city) => city['state']['id'] === form.state?.id)}
          />
        </div>
      </GovernanceIncludeInputs>

      <GovernanceIncludeFooter
        maxFiles={1}
        success={success}
        files={form.files}
        disabled={disabled()}
        onClick={() => setShowModal(true)}
        changeFiles={(files) => setForm({ ...form, files })}
      />

      <ConfirmGovernanceIncludeModal
        open={showModal}
        value="Endereço"
        onSubmit={handleSubmit}
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
