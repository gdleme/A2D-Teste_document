'use client';

import { useRouter } from 'next/navigation';

import * as Styled from './styles';
import { useUpdateGovernance } from './useUpdateGovernance';

import { RenderConditional } from '@/components';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmGovernanceUpdateModal } from '@/components/Modals/ConfirmModal';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { Governance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';

export function UpdateGovernance({ governance }: { governance: Governance }) {
  const router = useRouter();
  const state = useUpdateGovernance(governance);

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>EDIÇÃO - GOVERNANÇA SOCIETÁRIA</NewTitle>
        <NewDescription>
          Informe a qual cliente a governança estará relacionada e o CNPJ da instituição.
        </NewDescription>
      </NewCard>

      <RenderConditional conditional={!!state.errorMessage}>
        <NewCard
          style={{
            padding: '10px 20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between'
          }}
        >
          <Styled.ErrorMessage>
            Erro na criação do Perfil de governança. {state.errorMessage}
          </Styled.ErrorMessage>
          <Styled.ProfileBackButton onClick={() => router.replace(ROUTERS.GOVERNANCE.LIST)}>
            Voltar para lista
          </Styled.ProfileBackButton>
        </NewCard>
      </RenderConditional>

      <RenderConditional conditional={!!state.successUpdateGovernance?.id}>
        <NewCard style={{ padding: '10px 20px', display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Styled.Profile>
            Perfil de governança criado com <span>sucesso!</span>
          </Styled.Profile>

          <Styled.ProfileBackButton onClick={() => router.replace(ROUTERS.GOVERNANCE.LIST)}>
            Voltar para lista
          </Styled.ProfileBackButton>

          <Styled.ProfileView
            onClick={() =>
              router.push(`/corporate/governance/view/${state.successUpdateGovernance.id}`)
            }
          >
            Ver governança
          </Styled.ProfileView>

          <Styled.ProfileView
            onClick={() =>
              router.push(
                `${ROUTERS.GOVERNANCE.ADMIN_INCLUDE}/${state.successUpdateGovernance.id}?option=licenses`
              )
            }
          >
            Incluir Licenças e Alvarás
          </Styled.ProfileView>

          <Styled.ContainerSelectInclude>
            <Autocomplete
              value={state.selectedInclude}
              options={state.includeOptions}
              placeholder="Incluir outros dados"
              onChange={state.handleOnChangeInclude}
            />
          </Styled.ContainerSelectInclude>
        </NewCard>
      </RenderConditional>

      <NewCard style={{ padding: '10px 20px' }}>
        <Styled.Label>Cliente NetOffice</Styled.Label>
        <div className="container-select-input-create-governance">
          <Autocomplete
            options={state.companies}
            value={state.form.company}
            placeholder="Cliente NetOffice"
            onChange={(value) => state.handleChangeCompany(value)}
          />
        </div>
      </NewCard>

      <NewCard style={{ padding: '10px 20px' }}>
        <Styled.Label>A governança será do CNPJ</Styled.Label>
        <Styled.TextInput
          maxLength={18}
          name="document"
          disabled={true}
          placeholder="CNPJ"
          value={state.form.document}
          onChange={state.handleInputChange}
        />
      </NewCard>

      <NewCard style={{ padding: '10px 20px' }}>
        <Styled.Label>Emails para recebimento de notificação</Styled.Label>
        <Styled.TextInput
          name="mails"
          value={state.form.mails}
          onChange={state.handleInputChange}
          placeholder="Coloque aqui os emails separados por “,”."
        />
      </NewCard>

      <RenderConditional conditional={state.successUpdateGovernance === null}>
        <NewCard style={{ padding: '10px 20px' }}>
          <Styled.ButtonGroup>
            <Styled.Button
              type="submit"
              $variant="primary"
              style={{ minWidth: 200 }}
              disabled={!state.disabled}
              onClick={() => state.setConfirmUpdateGovernanceModal(true)}
            >
              SALVAR ALTERAÇÕES
            </Styled.Button>
            <Styled.Button type="button" $variant="secondary" onClick={state.handleClean}>
              Limpar
            </Styled.Button>
            <Styled.Button type="button" $variant="secondary" onClick={() => router.back()}>
              Cancelar
            </Styled.Button>
          </Styled.ButtonGroup>
        </NewCard>
      </RenderConditional>

      <ConfirmGovernanceUpdateModal
        isLoading={state.isLoading}
        value={state.form.document}
        onSubmit={state.handleSubmit}
        open={state.confirmUpdateGovernanceModal}
        onClose={() => state.setConfirmUpdateGovernanceModal(false)}
      />
    </NewContainerLayout>
  );
}
