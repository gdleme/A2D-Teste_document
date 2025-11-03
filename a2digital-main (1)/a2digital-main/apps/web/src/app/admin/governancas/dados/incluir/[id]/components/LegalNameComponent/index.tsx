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

const defaultValue = {
  name: '',
  files: [],
  operatedAt: new Date(),
  status: null as { id: string; title?: string }
};

export function LegalNameComponent({
  governance,
  handleClear
}: { governance: Governance; handleClear: () => void }) {
  const [form, setForm] = useState(defaultValue);
  const [success, setSuccess] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  const statusOptions = [
    { id: 'NULL', title: 'Nula' },
    { id: 'ACTIVE', title: 'Ativa' },
    { id: 'SUSPENDED', title: 'Suspensa' },
    { id: 'UNFIT', title: 'Inapta' },
    { id: 'ACTIVE_AND_NON_REGULAR', title: 'Ativa Não Regular' },
    { id: 'DEACTIVATED', title: 'Baixada' }
  ];

  const handleSubmit = () => {
    const data = {
      legal_name: form.name,
      cnpj_status: form.status.id,
      operated_at: form.operatedAt,
      document: form.files.length > 0 ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.SOCIAL_REASON, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar a razão social.')
      }
    );
  };

  function disabled() {
    if (!form.name || !form.operatedAt || !form.status) {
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
        Razão Social e Status do CNPJ
      </GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <div className="autocomplete-input" style={{ minWidth: 200 }}>
          <Autocomplete
            disabled={success}
            value={form.status}
            label="Status do CNPJ"
            options={statusOptions}
            onChange={(status) => setForm({ ...form, status })}
          />
        </div>
        <GovernanceTextField
          height={40}
          value={form.name}
          disabled={success}
          label="Razão Social"
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, name: event.target.value })}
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
        value="Razão Social e Status do CNPJ"
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
