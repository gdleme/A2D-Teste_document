'use client';

import React, { useState } from 'react';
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
import { EManagementProfiles } from '@/utils';

interface ManagementComponentProps {
  governance: Governance;
  handleClear: () => void;
}

const defaultValue = {
  name: '',
  files: [],
  profile: null,
  endAt: new Date(),
  initialAt: new Date(),
  operatedAt: new Date()
};

export function ManagementComponent({ governance, handleClear }: ManagementComponentProps) {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(defaultValue);
  const [showModal, setShowModal] = useState(false);
  const includeDataField = useIncludeDataField<object>();

  const managementProfileList = [
    {
      id: EManagementProfiles.SOCIO,
      title: 'Sócio'
    },
    {
      id: EManagementProfiles.SOCIO_ADMINISTRADOR,
      title: 'Sócio - Administrador'
    },
    {
      id: EManagementProfiles.DIRETOR,
      title: 'Diretor'
    }
  ];

  function handleSubmit() {
    const data = {
      name: form.name,
      profile: form.profile.id,
      operated_at: form.operatedAt,
      operation_date: form.operatedAt,
      document: form.files.length ? form.files[0] : undefined,
      end_at: form.profile.id === EManagementProfiles.DIRETOR ? form.endAt : undefined,
      initial_At: form.profile.id === EManagementProfiles.DIRETOR ? form.initialAt : undefined
    };

    includeDataField.mutate(
      { data, option: EGovernanceCategories.MANAGEMENT, governanceId: governance.id },
      {
        onSuccess: () => {
          setSuccess(true);

          setShowModal(false);
        },
        onError: () => toast.error(`Erro ao adicionar ${form.profile?.title}.`)
      }
    );
  }

  function disabled() {
    if (!form.name || !form.operatedAt || !form.profile?.id) {
      return true;
    }

    if ((form.profile.id === EManagementProfiles.DIRETOR && !form.initialAt) || !form.endAt) {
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
      <GovernanceIncludeHeader onClose={handleClear}>Titularidade e Gestão</GovernanceIncludeHeader>

      <GovernanceIncludeInputs>
        <GovernanceDatePicker
          disabled={success}
          label="Data da operação"
          value={form.operatedAt}
          onChange={(operatedAt) => setForm({ ...form, operatedAt })}
        />
        <div className="autocomplete-input" style={{ minWidth: 200 }}>
          <Autocomplete
            label="Perfil"
            disabled={success}
            value={form.profile}
            options={managementProfileList}
            onChange={(profile) => setForm({ ...form, profile })}
          />
        </div>
        <GovernanceTextField
          height={40}
          label="Nome"
          disabled={success}
          value={form.name}
          containerStyles={{ flex: 1 }}
          containerClassName="governance-text-field"
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
      </GovernanceIncludeInputs>

      <RenderConditional conditional={form.profile?.id === EManagementProfiles.DIRETOR}>
        <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
          <GovernanceDatePicker
            disabled={success}
            value={form.initialAt}
            label="Data inicial do mandato se for o caso"
            className="governance-date-picker-management-date"
            onChange={(initialAt) => setForm({ ...form, initialAt })}
          />
          <GovernanceDatePicker
            disabled={success}
            value={form.endAt}
            label="Data final do mandato se for o caso"
            onChange={(endAt) => setForm({ ...form, endAt })}
            className="governance-date-picker-management-date"
          />
        </GovernanceIncludeInputs>
      </RenderConditional>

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
        value="Titularidade e Gestão"
        onClose={() => setShowModal(false)}
        isLoading={includeDataField.isLoading}
      />
    </NewCard>
  );
}
