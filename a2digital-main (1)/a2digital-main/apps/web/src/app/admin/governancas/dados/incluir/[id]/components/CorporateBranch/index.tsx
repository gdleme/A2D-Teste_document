'use client';

import React from 'react';

import * as Styled from './styles';
import { useCorporateBranchComponent } from './useCorporateBranchComponent';

import { GovernanceDatePicker } from '@/app/admin/governancas/components/GovernanceDatePicker';
import { GovernanceIncludeFooter } from '@/app/admin/governancas/components/GovernanceIncludeFooter';
import { GovernanceIncludeHeader } from '@/app/admin/governancas/components/GovernanceIncludeHeader';
import { GovernanceIncludeInputs } from '@/app/admin/governancas/components/GovernanceIncludeInputs';
import { GovernanceTextField } from '@/app/admin/governancas/components/GovernanceInputField';
import { RenderConditional } from '@/components';
import { DownloadIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import {
  ConfirmGovernanceIncludeBranchModal,
  SuccessGovernanceIncludeBranchModal
} from '@/components/Modals/ConfirmModal';
import { NewCard } from '@/components/ui/ContainerLayout';
import type { Governance } from '@/schemas/Governance';
import { cepFormatter } from '@/utils/cepFormatter';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

const quantityOptions = [
  { id: '1', title: '1' },
  { id: '2', title: '2' },
  { id: '3', title: '3' },
  { id: '4', title: '4' },
  { id: '5', title: '5' },
  { id: '6', title: '6' },
  { id: '7', title: '7' },
  { id: '8', title: '8' },
  { id: '9', title: '9' },
  { id: '10', title: '10' }
];

interface CorporateBranchComponentProps {
  governance: Governance;
  handleClear: () => void;
}
export function CorporateBranchComponent({
  governance,
  handleClear
}: CorporateBranchComponentProps) {
  const { quantity, setQuantity, ...state } = useCorporateBranchComponent(governance.id);

  return (
    <NewCard style={{ padding: 20 }}>
      <GovernanceIncludeHeader onClose={handleClear}>Filiais</GovernanceIncludeHeader>

      <GovernanceIncludeInputs styles={{ justifyContent: 'space-between' }}>
        <div className="autocomplete-input" style={{ width: 350 }}>
          <Autocomplete
            value={quantity}
            options={quantityOptions}
            onChange={(value) => setQuantity(value)}
            label="Número de filiais a serem cadastradas"
          />
        </div>
        <Styled.ContainerButton>
          <Styled.Button onClick={() => state.fileRef.current.click()}>
            Cadastrar filial em massa com planilha
          </Styled.Button>
          <Styled.ButtonDownload href="/planilhas/cadastrar-filial.xlsx">
            <DownloadIcon /> Modelo
          </Styled.ButtonDownload>
        </Styled.ContainerButton>
        <input
          type="file"
          ref={state.fileRef}
          accept=".xlsx, .xls"
          style={{ display: 'none' }}
          onChange={(event) => state.onChangeReadFile(event.target.files[0])}
        />
      </GovernanceIncludeInputs>

      {state.forms.map((form, index) => (
        <React.Fragment key={index}>
          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceDatePicker
              label="Data da operação"
              value={form.operatedAt}
              disabled={state.success[index]?.value}
              onChange={(operatedAt) => {
                const updatedForms = [...state.forms];
                updatedForms[index].operatedAt = operatedAt;

                state.setForms(updatedForms);
              }}
            />
            <GovernanceTextField
              height={40}
              label="CNPJ"
              maxLength={18}
              value={form.cnpj}
              containerStyles={{ flex: 1 }}
              disabled={state.success[index]?.value}
              containerClassName="governance-text-field"
              onChange={(event) => {
                const updatedForms = [...state.forms];
                updatedForms[index].cnpj = event.target.value
                  ? cnpjFormatter(event.target.value)
                  : '';

                state.setForms(updatedForms);
              }}
            />
            <GovernanceTextField
              height={40}
              label="Nire"
              value={form.nire}
              containerStyles={{ flex: 2 }}
              disabled={state.success[index]?.value}
              containerClassName="governance-text-field"
              onChange={(event) => {
                const updatedForms = [...state.forms];
                updatedForms[index].nire = event.target.value;

                state.setForms(updatedForms);
              }}
            />
          </GovernanceIncludeInputs>

          <GovernanceIncludeInputs styles={{ marginTop: 20 }}>
            <GovernanceTextField
              height={40}
              label="Endereço"
              value={form.address}
              containerStyles={{ flex: 1.5 }}
              disabled={state.success[index]?.value}
              containerClassName="governance-text-field"
              onChange={(event) => {
                const updatedForms = [...state.forms];
                updatedForms[index].address = event.target.value;

                state.setForms(updatedForms);
              }}
            />
            <GovernanceTextField
              height={40}
              label="Complemento"
              value={form.complement}
              containerStyles={{ flex: 1 }}
              disabled={state.success[index]?.value}
              containerClassName="governance-text-field"
              onChange={(event) => {
                const updatedForms = [...state.forms];
                updatedForms[index].complement = event.target.value;

                state.setForms(updatedForms);
              }}
            />

            <GovernanceTextField
              height={40}
              label="CEP"
              maxLength={9}
              value={form.zipCode}
              disabled={state.success[index]?.value}
              containerStyles={{ width: 150 }}
              containerClassName="governance-text-field"
              onChange={(event) => {
                const updatedForms = [...state.forms];
                updatedForms[index].zipCode = event.target.value
                  ? cepFormatter(event.target.value)
                  : '';

                state.setForms(updatedForms);
              }}
            />
            <div className="autocomplete-input" style={{ minWidth: 200 }}>
              <Autocomplete
                label="País"
                options={state.countries}
                value={form.country}
                disabled={state.success[index]?.value}
                onChange={(value) => {
                  const updatedForms = [...state.forms];
                  updatedForms[index].country = value;

                  state.setForms(updatedForms);
                }}
              />
            </div>
            <div className="autocomplete-input" style={{ minWidth: 120 }}>
              <Autocomplete
                label="Estado"
                options={state.states}
                value={form.state}
                disabled={state.success[index]?.value}
                onChange={(value) => {
                  const updatedForms = [...state.forms];
                  updatedForms[index].state = value;

                  state.setForms(updatedForms);
                }}
              />
            </div>
            <div className="autocomplete-input" style={{ minWidth: 200 }}>
              <Autocomplete
                label="Cidade"
                value={form.city}
                disabled={state.success[index]?.value}
                options={state.cities.filter((city) => city['state']['id'] === form.state?.id)}
                onChange={(value) => {
                  const updatedForms = [...state.forms];
                  updatedForms[index].city = value;

                  state.setForms(updatedForms);
                }}
              />
            </div>
          </GovernanceIncludeInputs>
          <RenderConditional conditional={!state.hasFile}>
            <GovernanceIncludeFooter
              files={[]}
              maxFiles={0}
              changeFiles={() => {}}
              disabled={state.disabled(index)}
              success={state.success[index]?.value}
              onClick={() => state.setShowModal({ id: index, value: true, cnpj: form.cnpj })}
            />
          </RenderConditional>
          <RenderConditional conditional={state.success[index]?.success}>
            <Styled.SuccessMessage>
              <RenderConditional conditional={!state.alreadyExists[index]?.value}>
                Filial salva com <span>sucesso</span>.{' '}
              </RenderConditional>
              <RenderConditional conditional={state.success[index]?.type === 'governance'}>
                Perfil de Governança criado com <span>sucesso</span> para o CNPJ {form.cnpj}
              </RenderConditional>
            </Styled.SuccessMessage>
          </RenderConditional>
          <RenderConditional conditional={state.hasFile && !state.success[index]?.success}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 25 }}>
              <Styled.Button
                onClick={() =>
                  state.setShowSuccessGovernance({ id: index, value: true, cnpj: form.cnpj })
                }
              >
                Criar Governança
              </Styled.Button>
            </div>
          </RenderConditional>
        </React.Fragment>
      ))}

      <ConfirmGovernanceIncludeBranchModal
        type="branches"
        isLoading={state.isLoading}
        value={state.showModal?.cnpj}
        onSubmit={state.handleSubmit}
        open={state.showModal?.value}
        onClose={() => state.setShowModal(null)}
      />

      <SuccessGovernanceIncludeBranchModal
        type="success"
        open={state.showSuccess}
        onClose={() => state.setShowSuccess(false)}
        description="Perfil de governança criado com"
        value={state.alreadyExist ? '' : 'Filial cadastrada com'}
      />

      <SuccessGovernanceIncludeBranchModal
        type="error"
        open={state.showError}
        onClose={() => state.setShowError(false)}
        value="Filial cadastrada já possui governança."
      />
      <ConfirmGovernanceIncludeBranchModal
        isLoading={state.isLoading}
        onSubmit={state.handleSubmitGovernance}
        open={state.showSuccessGovernance?.value}
        type={state.alreadyExist ? 'error' : 'governance'}
        onClose={() => state.setShowSuccessGovernance(null)}
      />
    </NewCard>
  );
}
