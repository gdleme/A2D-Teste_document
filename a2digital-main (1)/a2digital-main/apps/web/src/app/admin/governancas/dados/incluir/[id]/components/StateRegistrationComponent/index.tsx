/* eslint-disable camelcase */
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
import { useIncludeDataField } from '@/hooks/useGovernances';
import type { Governance } from '@/schemas/Governance';
import { EGovernanceCategories } from '@/services/GovernanceService';

interface StateRegistrationComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  files: [],
  status: null,
  stateRegistration: '',
  operatedAt: new Date()
};
export function StateRegistrationComponent({
  handleClear,
  governance
}: StateRegistrationComponentProps) {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(defaultValue);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  const handleSubmit = () => {
    const data = {
      status: form.status.id,
      operated_at: form.operatedAt,
      state_registration: form.stateRegistration,
      document: form.files.length ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.STATE_REGISTRATION, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar o CNAE.')
      }
    );
  };

  const stateRegistrationStatuses = [
    { id: 'ACTIVE', title: 'Ativo' },
    { id: 'CLOSED', title: 'Fechado' },
    { id: 'SUSPENDED', title: 'Suspenso' },
    { id: 'NONE', title: 'Nenhum' }
  ];

  function disabled() {
    if (!form.stateRegistration || !form.operatedAt || !form.status?.id) {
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
      <GovernanceIncludeHeader onClose={handleClear}>Inscrição estadual</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <div className="autocomplete-input" style={{ minWidth: 200 }}>
          <Autocomplete
            label="Status"
            disabled={success}
            value={form.status}
            options={stateRegistrationStatuses}
            onChange={(status) => setForm({ ...form, status })}
          />
        </div>
        <GovernanceTextField
          height={40}
          disabled={success}
          value={form.stateRegistration}
          containerStyles={{ flex: 1 }}
          label="Nova Inscrição estadual"
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, stateRegistration: event.target.value })}
        />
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
        onSubmit={handleSubmit}
        value="Inscrição estadual"
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
