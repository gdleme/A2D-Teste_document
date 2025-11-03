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

interface CnaeComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  code: '',
  files: [],
  title: '',
  operatedAt: new Date()
};
export function CnaeComponent({ governance, handleClear }: CnaeComponentProps) {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(defaultValue);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  const handleSubmit = () => {
    const data = {
      code: form.code,
      title: form.title,
      operated_at: form.operatedAt,
      document: form.files.length ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.CNAE, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar o CNAE.')
      }
    );
  };

  function disabled() {
    if (!form.code || !form.operatedAt || !form.title) {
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
      <GovernanceIncludeHeader onClose={handleClear}>
        CNAES - Classificação Nacional de Atividades Econômicas
      </GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <GovernanceTextField
          height={40}
          disabled={success}
          label="Código"
          value={form.code}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, code: event.target.value })}
        />
        <GovernanceTextField
          height={40}
          label="Título"
          disabled={success}
          value={form.title}
          containerStyles={{ flex: 1.5 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, title: event.target.value })}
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
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
        value="CNAES - Classificação Nacional de Atividades Econômicas "
      />
    </NewCard>
  );
}
