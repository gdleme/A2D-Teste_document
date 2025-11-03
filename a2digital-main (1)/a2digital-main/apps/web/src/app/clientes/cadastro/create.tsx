'use client';

import { useCreateCustomer } from '@/app/clientes/cadastro/useCreateCustomers';
import * as Icons from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { CustomSpinner } from '@/components/Spinner';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { User } from '@/schemas';
import './styles.css';
import { ROUTERS } from '@/schemas/Routes';
import { useRouter } from '@bprogress/next';

export function CreateCustomer({ user }: { user: User }) {
  const router = useRouter();
  const { form, ...state } = useCreateCustomer(user.company.id);

  return (
    <NewContainerLayout style={{ paddingBottom: 20 }}>
      <NewCard>
        <Icons.BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.push(ROUTERS.CUSTOMER.LIST)}
        />
        <NewTitle>Gestão de acessos</NewTitle>
        <NewDescription>Cadastramento e gestão de usuários.</NewDescription>
      </NewCard>

      <div className="customers-list-tabs">
        <p onClick={() => router.push(ROUTERS.CUSTOMER.LIST)}>Usuários</p>
        <p className="customers-list-tabs-active">Cadastrar</p>
      </div>

      <div className="create-customer-container">
        <div className="create-customer-form-field">
          <label htmlFor="user-name">Nome do usuário</label>
          <input
            id="user-name"
            type="text"
            autoComplete="off"
            value={form.name}
            placeholder="Coloque aqui o nome do usuário"
            onChange={(event) => state.handleOnChange('name', event.target.value)}
          />
        </div>

        <div className="create-customer-form-field">
          <label htmlFor="user-email">Email do Usuário</label>
          <input
            id="user-email"
            type="email"
            autoComplete="off"
            autoCapitalize="none"
            value={form.email}
            placeholder="Coloque aqui o email do usuário"
            onChange={(event) => state.handleOnChange('email', event.target.value)}
          />
        </div>

        <div className="create-customer-container-checkbox">
          {form.role === 'OWNER' ? (
            <Icons.CheckBoxOnIcon
              onClick={() => state.handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}
            />
          ) : (
            <Icons.CheckBoxOffIcon
              onClick={() => state.handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}
            />
          )}
          <div onClick={() => state.handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}>
            <p>Tornar Proprietário</p>
            <p style={{ marginTop: 10, fontWeight: 300, fontSize: 12 }}>
              Proprietários são utilizadores os quais podem gerir o projeto.
            </p>
          </div>

          <div className="create-customer-form-autocomplete">
            <Autocomplete
              label="Projetos"
              multiple={true}
              value={form.projects}
              options={state.projects}
              onChange={(value) => state.handleOnChange('projects', value)}
            />
          </div>
        </div>

        <div className="create-customer-container-checkbox">
          {form.role === 'VISITOR' ? (
            <Icons.CheckBoxOnIcon
              onClick={() =>
                state.handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')
              }
            />
          ) : (
            <Icons.CheckBoxOffIcon
              onClick={() =>
                state.handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')
              }
            />
          )}
          <div
            onClick={() => state.handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')}
          >
            <p>Convidar como Visitante</p>
            <p style={{ marginTop: 10, fontWeight: 300, fontSize: 12 }}>
              Visitantes são utilizadores os quais podem ver informações sobre o projeto.
            </p>
          </div>

          <div className="create-customer-form-autocomplete">
            <Autocomplete
              label="Projetos"
              multiple={true}
              value={form.projects}
              options={state.projects}
              onChange={(value) => state.handleOnChange('projects', value)}
            />
          </div>
        </div>
        <div className="create-customer-container-checkbox">
          {form.shareGovernance ? (
            <Icons.CheckBoxOnIcon
              onClick={() => state.handleOnChange('shareGovernance', !form.shareGovernance)}
            />
          ) : (
            <Icons.CheckBoxOffIcon
              onClick={() => state.handleOnChange('shareGovernance', !form.shareGovernance)}
            />
          )}
          <div onClick={() => state.handleOnChange('shareGovernance', !form.shareGovernance)}>
            <p>Compartilhar governança</p>
          </div>
        </div>
        <div className="create-customer-container-buttons">
          <button disabled={!state.disabled} onClick={state.isLoading ? null : state.handleSubmit}>
            {state.isLoading ? <CustomSpinner /> : 'Enviar convite'}
          </button>
          <button onClick={state.handleResetForm}>Limpar</button>
        </div>
      </div>
    </NewContainerLayout>
  );
}
