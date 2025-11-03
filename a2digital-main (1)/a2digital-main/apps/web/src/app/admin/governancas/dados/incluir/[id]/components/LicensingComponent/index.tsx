import React from 'react';

import * as Styled from './styles';
import { useLicensingComponent } from './useLicensingComponent';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { RenderConditional } from '@/components';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmGovernanceIncludeModal } from '@/components/Modals/ConfirmModal';
import { NewCard } from '@/components/ui/ContainerLayout';
import type { Governance } from '@/schemas/Governance';
import './styles.css';

export function LicensingComponent({
  governance,
  handleClear
}: { governance: Governance; handleClear: () => void }) {
  const { quantityOptions, forms, success, ...state } = useLicensingComponent(governance);

  return (
    <NewCard style={{ paddingLeft: 20 }}>
      <GovernanceIncludeHeader onClose={handleClear}>Licenças e Alvarás</GovernanceIncludeHeader>

      <GovernanceIncludeInputs styles={{ justifyContent: 'space-between', marginBottom: 20 }}>
        <div className="autocomplete-input" style={{ width: 260 }}>
          <Autocomplete
            value={state.quantity}
            options={quantityOptions}
            onChange={(value) => state.setQuantity(value)}
            label="Número de licrnças a serem cadastradas"
          />
        </div>
      </GovernanceIncludeInputs>

      {forms.map((form, index) => (
        <React.Fragment key={index}>
          <RenderConditional conditional={success[index]?.value}>
            <Styled.Message>
              Inclusão de dados com <span>sucesso!</span>
            </Styled.Message>
          </RenderConditional>
          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data de emissão"
              value={form.operatedAt}
              disabled={success[index]?.value}
              className={form.operatedAt ? '' : 'governance-date-picker'}
              onChange={(operatedAt) => {
                const updatedForms = [...forms];

                updatedForms[index].operatedAt = operatedAt;

                state.setForms(updatedForms);
              }}
            />
            <Styled.ContainerSelector
              onClick={success[index]?.value ? null : () => state.handleSelected(index)}
            >
              <Styled.Checkbox selected={form.selected} />
              <Styled.CheckboxLabel>É um protocolo</Styled.CheckboxLabel>
            </Styled.ContainerSelector>
            <GovernanceDatePicker
              value={form.expiredAt}
              label="Data de validade"
              disabled={success[index]?.value || form?.selected}
              className={form.expiredAt ? '' : 'governance-date-picker'}
              onChange={(expiredAt) => {
                const updatedForms = [...forms];

                updatedForms[index].expiredAt = expiredAt;

                state.setForms(updatedForms);
              }}
            />
            <div className="autocomplete-input" style={{ flex: 1 }}>
              <Autocomplete
                value={form.license}
                options={state.licenses}
                disabled={success[index]?.value}
                onChange={(license) => {
                  const updatedForms = [...forms];

                  updatedForms[index].license = license;

                  state.setForms(updatedForms);
                }}
                label="Informe a licença ou alvará a ser cadastrado"
              />
            </div>
          </GovernanceIncludeInputs>

          <GovernanceIncludeFooter
            maxFiles={100}
            multiple={true}
            files={form.files}
            success={success[index]?.value}
            disabled={state.disabled(index)}
            onClick={() => state.setShowModal({ id: index, value: true })}
            changeFiles={(files) => {
              const updatedForms = [...forms];

              updatedForms[index].files = files;

              state.setForms(updatedForms);
            }}
          />
          <div style={{ marginBottom: 20 }} />
        </React.Fragment>
      ))}

      <ConfirmGovernanceIncludeModal
        value="Licenças e Alvarás"
        isLoading={state.isLoading}
        open={state.showModal?.value}
        onSubmit={state.handleSubmit}
        onClose={() => state.setShowModal(null)}
      />
    </NewCard>
  );
}
