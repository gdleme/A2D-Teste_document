'use client';

import * as Icons from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { CustomSpinner } from '@/components/Spinner';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import './styles.css';
import { RenderConditional } from '@/components';
import type { Company } from '@/schemas';
import { ROUTERS } from '@/schemas/Routes';
import { useRouter } from '@bprogress/next';
import { useAdminCreateCustomer } from './useAdminCreateCustomer';

export function AdminCreateCustomer({ companies }: { companies: Company[] }) {
  const router = useRouter();
  const { form, handleOnChange, ...state } = useAdminCreateCustomer();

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
      <div className="create-customer-container">
        <div className="create-customer-form-field-autocomplete">
          <label htmlFor="company">Cliente</label>
          <Autocomplete
            options={companies}
            value={form.company}
            placeholder="Selecione uma empresa"
            onChange={(value) => handleOnChange('company', value)}
          />
        </div>
        <div className="create-customer-form-field">
          <label htmlFor="user-name">Nome do usuário</label>
          <input
            id="user-name"
            type="text"
            autoComplete="off"
            value={form.name}
            placeholder="Coloque aqui o nome do usuário"
            onChange={(event) => handleOnChange('name', event.target.value)}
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
            onChange={(event) => handleOnChange('email', event.target.value)}
          />
        </div>

        <div className="create-customer-container-checkbox">
          {form.role === 'ADMIN' ? (
            <Icons.CheckBoxOnIcon
              onClick={() => handleOnChange('role', form.role === 'ADMIN' ? null : 'ADMIN')}
            />
          ) : (
            <Icons.CheckBoxOffIcon
              onClick={() => handleOnChange('role', form.role === 'ADMIN' ? null : 'ADMIN')}
            />
          )}
          <div onClick={() => handleOnChange('role', form.role === 'ADMIN' ? null : 'ADMIN')}>
            <p>Administrador</p>
            <p style={{ marginTop: 10, fontWeight: 300, fontSize: 12 }}>
              Administradores são utilizadores que fazem a gestão da conta do cliente.
            </p>
          </div>
        </div>

        <RenderConditional conditional={form.role !== 'ADMIN'}>
          <div className="create-customer-container-checkbox">
            {form.role === 'OWNER' ? (
              <Icons.CheckBoxOnIcon
                onClick={() => handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}
              />
            ) : (
              <Icons.CheckBoxOffIcon
                onClick={() => handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}
              />
            )}
            <div onClick={() => handleOnChange('role', form.role === 'OWNER' ? null : 'OWNER')}>
              <p>Convidar com Proprietário</p>
              <p style={{ marginTop: 10, fontWeight: 300, fontSize: 12 }}>
                Proprietários são utilizadores os quais podem gerir o projeto.
              </p>
            </div>

            <div className="create-customer-form-autocomplete">
              <Autocomplete
                label="Projetos"
                multiple={true}
                options={state.projects}
                value={form.projects}
                onChange={(value) => handleOnChange('projects', value)}
              />
            </div>
          </div>

          <div className="create-customer-container-checkbox">
            {form.role === 'VISITOR' ? (
              <Icons.CheckBoxOnIcon
                onClick={() => handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')}
              />
            ) : (
              <Icons.CheckBoxOffIcon
                onClick={() => handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')}
              />
            )}
            <div onClick={() => handleOnChange('role', form.role === 'VISITOR' ? null : 'VISITOR')}>
              <p>Convidar como Visitante</p>
              <p style={{ marginTop: 10, fontWeight: 300, fontSize: 12 }}>
                Visitantes são utilizadores os quais podem ver informações sobre o projeto.
              </p>
            </div>

            <div className="create-customer-form-autocomplete">
              <Autocomplete
                options={state.projects}
                label="Projetos"
                multiple={true}
                onChange={(value) => handleOnChange('projects', value)}
              />
            </div>
          </div>

          <div className="create-customer-container-checkbox">
            {form.shareGovernance ? (
              <Icons.CheckBoxOnIcon
                onClick={() => handleOnChange('shareGovernance', !form.shareGovernance)}
              />
            ) : (
              <Icons.CheckBoxOffIcon
                onClick={() => handleOnChange('shareGovernance', !form.shareGovernance)}
              />
            )}
            <div onClick={() => handleOnChange('shareGovernance', !form.shareGovernance)}>
              <p>Compartilhar governança</p>
            </div>
          </div>
        </RenderConditional>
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
