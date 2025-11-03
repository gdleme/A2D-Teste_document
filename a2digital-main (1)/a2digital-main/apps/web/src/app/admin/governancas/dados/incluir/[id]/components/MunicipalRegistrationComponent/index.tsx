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
import { queryClient } from '@/providers';
import type { Governance } from '@/schemas/Governance';
import { EGovernanceCategories } from '@/services/GovernanceService';

import './styles.css';

interface MunicipalRegistrationComponentProps {
  handleClear: () => void;
  governance: Governance;
}

const defaultValue = {
  files: [],
  contact: '',
  counter_data: '',
  created_at: null,
  updated_at: null,
  municipal_registration: '',
  status: null as { id: string; title?: string } | null
};

const options = [
  {
    id: 'Ativo',
    title: 'Ativo'
  },
  {
    id: 'Inativo',
    title: 'Inativo'
  },
  {
    id: 'Baixado',
    title: 'Baixado'
  }
];
export function MunicipalRegistrationComponent({
  handleClear,
  governance
}: MunicipalRegistrationComponentProps) {
  const [success, setSuccess] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();
  const [form, setForm] = useState(() =>
    governance?.municipal_registrations?.length
      ? {
          files: [],
          contact: governance?.municipal_registrations[0]?.contact,
          counter_data: governance?.municipal_registrations[0]?.counter_data,
          created_at: new Date(governance?.municipal_registrations[0]?.created_at),
          updated_at: new Date(governance?.municipal_registrations[0]?.updated_at),
          municipal_registration: governance?.municipal_registrations[0]?.municipal_registration,
          status: options.find((item) => item.id === governance?.municipal_registrations[0]?.status)
        }
      : defaultValue
  );

  function disabled() {
    if (
      !form.municipal_registration ||
      !form.status?.id ||
      !form.contact ||
      !form.counter_data ||
      !form.created_at ||
      !form.updated_at
    ) {
      return true;
    }

    return false;
  }

  function handleSubmit() {
    const data = {
      contact: form.contact,
      status: form.status?.id,
      created_at: form.created_at,
      updated_at: form.updated_at,
      counter_data: form.counter_data,
      municipal_registration: form.municipal_registration,
      document: form.files.length ? form.files[0] : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.MUNICIPAL_REGISTRATION, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);

          queryClient.invalidateQueries(['governance', 'details', governance.id]);
        },
        onError: () => toast.error('Erro ao adicionar o Inscrição Municipal.')
      }
    );
  }

  return (
    <NewCard style={{ padding: 20 }}>
      <RenderConditional conditional={success}>
        <SuccessMessage>
          Inclusão de dados salva com <span>sucesso!</span>
        </SuccessMessage>
      </RenderConditional>

      <GovernanceIncludeHeader onClose={handleClear}>Inscrição Municipal</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceTextField
          height={40}
          label="Número da Inscrição"
          containerStyles={{ flex: 1 }}
          value={form.municipal_registration}
          containerClassName="governance-text-field"
          disabled={success || governance?.municipal_registrations?.length > 0}
          onChange={(event) => setForm({ ...form, municipal_registration: event.target.value })}
        />
        <div style={{ flex: 1 }} className={!form.status ? 'governance-date-picker' : ''}>
          <Autocomplete
            options={options}
            disabled={success}
            value={form.status}
            label="Situação Cadastral"
            onChange={(status) => setForm({ ...form, status })}
          />
        </div>
        <GovernanceDatePicker
          value={form.created_at}
          label="Data de Inscrição"
          className={form.created_at ? '' : 'governance-date-picker'}
          onChange={(created_at) => setForm({ ...form, created_at })}
          disabled={success || governance?.municipal_registrations?.length > 0}
        />
        <GovernanceDatePicker
          disabled={success}
          value={form.updated_at}
          label="Data da última atualização"
          className={form.updated_at ? '' : 'governance-date-picker'}
          onChange={(updated_at) => setForm({ ...form, updated_at })}
        />
      </GovernanceIncludeInputs>

      <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
        <GovernanceTextField
          height={40}
          disabled={success}
          value={form.contact}
          label="Email cadastrado"
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, contact: event.target.value })}
        />
      </GovernanceIncludeInputs>

      <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
        <GovernanceTextField
          height={40}
          label="Dados do Contador"
          disabled={success}
          value={form.counter_data}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, counter_data: event.target.value })}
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
        value="Inscrição Municipal"
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
