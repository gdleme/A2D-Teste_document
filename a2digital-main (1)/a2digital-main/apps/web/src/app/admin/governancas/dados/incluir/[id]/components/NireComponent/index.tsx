import { useState } from 'react';
import { toast } from 'react-toastify';

import { SuccessMessage } from '../SuccessMessage';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { ConfirmGovernanceIncludeModal } from '@/components/Modals/ConfirmModal';
import { NewCard } from '@/components/ui/ContainerLayout';
import { useIncludeDataField } from '@/hooks/useGovernances';
import type { Governance } from '@/schemas/Governance';
import { EGovernanceCategories } from '@/services/GovernanceService';

interface NireComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  files: [],
  nire: '',
  operatedAt: new Date()
};
export function NireComponent({ handleClear, governance }: NireComponentProps) {
  const [form, setForm] = useState(defaultValue);
  const [success, setSuccess] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  function disabled() {
    if (!form.nire || !form.operatedAt) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = {
      nire: form.nire,
      operated_at: form.operatedAt,
      document: form.files.length > 0 ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.NIRE, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar o nire.')
      }
    );
  }

  return (
    <NewCard style={{ paddingLeft: 20 }}>
      <RenderConditional conditional={success}>
        <SuccessMessage>
          Inclusão de dados com <span>sucesso!</span>
        </SuccessMessage>
      </RenderConditional>
      <GovernanceIncludeHeader onClose={handleClear}>Nire</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data de emissão"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <GovernanceTextField
          height={40}
          label="Nire"
          disabled={success}
          value={form.nire}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, nire: event.target.value })}
        />
      </GovernanceIncludeInputs>

      <GovernanceIncludeFooter
        maxFiles={100}
        multiple={true}
        success={success}
        files={form.files}
        disabled={disabled()}
        onClick={() => setShowModal(true)}
        changeFiles={(files) => setForm({ ...form, files })}
      />

      <ConfirmGovernanceIncludeModal
        value="Nire"
        open={showModal}
        isLoading={false}
        onSubmit={handleSubmit}
        onClose={() => setShowModal(false)}
      />
    </NewCard>
  );
}
