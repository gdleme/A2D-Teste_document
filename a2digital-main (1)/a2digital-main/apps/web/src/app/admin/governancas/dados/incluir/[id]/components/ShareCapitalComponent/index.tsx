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

interface ShareCapitalComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  files: [],
  type: null,
  value: '',
  stock: '',
  holderStock: '',
  operatedAt: new Date()
};

export function ShareCapitalComponent({ handleClear, governance }: ShareCapitalComponentProps) {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(defaultValue);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  const handleSubmit = () => {
    const data = {
      value: form.value,
      stock: form.stock,
      type: form.type.id,
      operated_at: form.operatedAt,
      holder_stock: form.holderStock,
      document: form.files.length ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.SHARE_CAPITAL, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error('Erro ao adicionar o capital social.')
      }
    );
  };

  const shareCapitalTypes = [
    {
      id: 'POSITIVE',
      title: 'Positiva'
    },
    {
      id: 'NEGATIVE',
      title: 'Negativa'
    }
  ];

  function disabled() {
    if (!form.type?.id || !form.operatedAt || !form.stock || !form.holderStock || !form.value) {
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
      <GovernanceIncludeHeader onClose={handleClear}>Capital Social</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <div className="autocomplete-input" style={{ minWidth: 200 }}>
          <Autocomplete
            label="Tipo"
            value={form.type}
            disabled={success}
            options={shareCapitalTypes}
            onChange={(type) => setForm({ ...form, type })}
          />
        </div>
        <GovernanceTextField
          height={40}
          label="Valor"
          disabled={success}
          value={form.value}
          containerStyles={{ width: 200 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, value: event.target.value })}
        />
        <GovernanceTextField
          height={40}
          disabled={success}
          value={form.holderStock}
          label="Ações em Tesouraria"
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, holderStock: event.target.value })}
        />{' '}
        <GovernanceTextField
          height={40}
          label="Ações"
          disabled={success}
          value={form.stock}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, stock: event.target.value })}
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
        value="Capital Social"
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
