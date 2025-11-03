'use client';

import { useRouter } from 'next/navigation';

import * as Styled from './styles';
import { useCreateGovernance } from './useCreateGovernance';

import { RenderConditional } from '@/components';
import { BackIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { AutocompleteChip } from '@/components/Inputs/AutocompleteChip';
import { ConfirmGovernanceModal } from '@/components/Modals/ConfirmModal';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import { ROUTERS } from '@/schemas/Routes';

export default function () {
  const router = useRouter();

  const { selected, setSelected, ...state } = useCreateGovernance();

  return (
    <NewContainerLayout>
      <NewCard>
        <BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>CRIAÇÃO - GOVERNANÇA SOCIETÁRIA</NewTitle>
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

      <RenderConditional conditional={!!state.successData?.id}>
        <NewCard style={{ padding: '10px 20px', display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Styled.Profile>
            Perfil de governança criado com <span>sucesso!</span>
          </Styled.Profile>

          <Styled.ProfileBackButton onClick={() => router.replace(ROUTERS.GOVERNANCE.LIST)}>
            Voltar para lista
          </Styled.ProfileBackButton>

          <Styled.ProfileView
            onClick={() => router.push(`${ROUTERS.GOVERNANCE.ADMIN_VIEW}/${state.successData.id}`)}
          >
            Ver governança
          </Styled.ProfileView>

          <Styled.ProfileView
            onClick={() =>
              router.push(
                `${ROUTERS.GOVERNANCE.ADMIN_INCLUDE}/${state.successData.id}?option=licenses`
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
          placeholder="CNPJ"
          value={state.form.document}
          onChange={state.handleInputChange}
        />
      </NewCard>

      <NewCard
        style={{
          padding: '10px 20px',
          minHeight: 50,
          display: 'flex',
          gap: 20,
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        <Styled.Checkbox onClick={() => setSelected(!selected)} selected={selected} />
        <Styled.CheckboxText onClick={() => setSelected(!selected)}>
          Esta governança é para uma filial{' '}
        </Styled.CheckboxText>

        <RenderConditional conditional={selected}>
          <Styled.ContainerInputCNPJ>
            <Styled.TextInput
              name="governanceParentCnpj"
              onChange={state.handleInputChange}
              value={state.form.governanceParentCnpj}
              placeholder="Informe o CNPJ da Matriz"
            />
          </Styled.ContainerInputCNPJ>
        </RenderConditional>
      </NewCard>
      <NewCard style={{ padding: '10px 20px' }}>
        <Styled.Label>Emails para recebimento de notificação</Styled.Label>
        <AutocompleteChip
          value={state.form.mails}
          placeholder="Digite e pressione Enter"
          onChange={(value) => state.setForm((prev) => ({ ...prev, mails: value }))}
        />
      </NewCard>

      <RenderConditional conditional={!state.successData}>
        <NewCard style={{ padding: '10px 20px' }}>
          <Styled.ButtonGroup>
            <Styled.Button
              type="submit"
              $variant="primary"
              style={{ minWidth: 350 }}
              disabled={state.disabled}
              onClick={() => state.setConfirmCreateGovernanceModal(true)}
            >
              CONSULTAR RECEITA E CRIAR GOVERNANÇA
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

      <ConfirmGovernanceModal
        isLoading={state.isLoading}
        value={state.form.document}
        onSubmit={state.handleSubmit}
        open={state.confirmCreateGovernanceModal}
        onClose={() => state.setConfirmCreateGovernanceModal(false)}
      />
    </NewContainerLayout>
  );
}
