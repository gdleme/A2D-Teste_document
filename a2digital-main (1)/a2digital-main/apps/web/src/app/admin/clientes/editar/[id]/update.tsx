'use client';
import { RenderConditional } from '@/components';
import * as Icons from '@/components/Icon/Icons';
import { CustomSpinner } from '@/components/Spinner';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';
import type { User } from '@/schemas';
import { useRouter } from '@bprogress/next';
import { useAdminUpdateCustomer } from './useAdminUpdateCustomer';
import './styles.css';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { AddProjectModal } from '@/components/Modals/AddProjectModal';

interface AdminUpdateCustomerProps {
  user: User;
  option: string;
}
export function AdminUpdateCustomer({ user, option }: AdminUpdateCustomerProps) {
  const router = useRouter();
  const { form, companies, ...state } = useAdminUpdateCustomer(user);

  return (
    <NewContainerLayout style={{ paddingBottom: 20 }}>
      <NewCard>
        <Icons.BackIcon
          style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          onClick={() => router.back()}
        />
        <NewTitle>Gestão de acessos</NewTitle>
        <NewDescription>Cadastramento e gestão de usuários.</NewDescription>
      </NewCard>

      <div className="update-customer-container">
        <p className="update-customer-container-title">Perfil do Usuário</p>
        <RenderConditional conditional={user.role === 'ADMIN'}>
          <div className="create-customer-form-field-autocomplete">
            <label htmlFor="company">Cliente</label>
            <Autocomplete
              options={companies}
              value={form.company}
              disabled={option !== 'edição'}
              placeholder="Selecione uma empresa"
              onChange={(value) => state.handleChange('company', value)}
            />
          </div>
        </RenderConditional>

        <div className="update-customer-form-field">
          <label htmlFor="user-name">Nome do usuário</label>
          <input
            id="user-name"
            type="text"
            autoComplete="off"
            value={form.name}
            disabled={option !== 'edição'}
            placeholder="Coloque aqui o nome do usuário"
            onChange={(event) => state.handleChange('name', event.target.value)}
          />
        </div>

        <div className="update-customer-form-field">
          <label htmlFor="user-email">Email do Usuário</label>
          <input
            id="user-email"
            type="email"
            autoComplete="off"
            autoCapitalize="none"
            value={form.email}
            disabled={option !== 'edição'}
            placeholder="Coloque aqui o email do usuário"
            onChange={(event) => state.handleChange('email', event.target.value)}
          />
        </div>

        <RenderConditional conditional={option !== 'edição'}>
          <RenderConditional conditional={user.role === 'ADMIN'}>
            <div className="update-customer-form-field-card-projects">
              <p>Administrador</p>

              <div className="update-customer-form-field-card-projects-companies">
                <RenderConditional conditional={Boolean(form?.company?.id)}>
                  <p className="update-customer-form-field-card-projects-companies-empty">
                    Tem acesso a todos os projetos da {form?.company?.name}
                  </p>
                </RenderConditional>
              </div>
            </div>
          </RenderConditional>

          <div className="update-customer-form-field-card-projects">
            <p>Proprietário</p>

            <div className="update-customer-form-field-card-projects-companies">
              <RenderConditional conditional={Boolean(state.projectsOwner.length > 0)}>
                {state.projectsOwner.map((project) => (
                  <div
                    key={project.id}
                    className="update-customer-form-field-card-projects-companies-title"
                  >
                    {project.title}{' '}
                    <RenderConditional conditional={option === 'edição'}>
                      <Icons.TrailingIcon style={{ cursor: 'pointer' }} onClick={() => {}} />
                    </RenderConditional>
                  </div>
                ))}
              </RenderConditional>

              <RenderConditional conditional={state.projectsOwner.length === 0}>
                <p className="update-customer-form-field-card-projects-companies-empty">
                  Sem projetos. O convite deve ser feito na tela do projeto.
                </p>
              </RenderConditional>
            </div>
          </div>

          <div className="update-customer-form-field-card-projects">
            <p>Visitante</p>

            <div className="update-customer-form-field-card-projects-companies">
              <RenderConditional conditional={Boolean(state.projectsVisitor.length === 0)}>
                <p className="update-customer-form-field-card-projects-companies-empty">
                  Sem projetos. O convite deve ser feito na tela do projeto.
                </p>
              </RenderConditional>

              <RenderConditional conditional={Boolean(state.projectsVisitor.length > 0)}>
                {state.projectsVisitor.map((project) => (
                  <div
                    key={project.id}
                    className="update-customer-form-field-card-projects-companies-title"
                  >
                    {project.title}{' '}
                    <RenderConditional conditional={option === 'edição'}>
                      <Icons.TrailingIcon
                        style={{ cursor: 'pointer' }}
                        onClick={() => state.handleRemoveProject(project.id, 'VISITOR')}
                      />
                    </RenderConditional>
                  </div>
                ))}
              </RenderConditional>
            </div>
          </div>
        </RenderConditional>

        <RenderConditional conditional={option === 'edição'}>
          <RenderConditional conditional={user.role === 'ADMIN'}>
            <div className="update-customer-form-field-card-projects">
              <p>Administrador</p>

              <div className="update-customer-form-field-card-projects-companies">
                <RenderConditional conditional={Boolean(form?.company?.id)}>
                  <p className="update-customer-form-field-card-projects-companies-empty">
                    Tem acesso a todos os projetos da {form?.company?.name}
                  </p>
                </RenderConditional>
              </div>
            </div>
          </RenderConditional>

          <div className="update-customer-form-field-card-projects">
            <div className="update-customer-form-field-card-projects-title">
              <p>Proprietário</p>
              <button onClick={() => state.handleOpenModal('OWNER')}>Incluir Projetos</button>
            </div>

            <div className="update-customer-form-field-card-projects-companies">
              <RenderConditional conditional={Boolean(form.projectOwners.length > 0)}>
                {form.projectOwners.map((project) => (
                  <div
                    key={project.id}
                    className="update-customer-form-field-card-projects-companies-title"
                  >
                    {project.title}{' '}
                    <RenderConditional conditional={option === 'edição'}>
                      <Icons.TrailingIcon
                        style={{ cursor: 'pointer' }}
                        onClick={() => state.handleRemoveProject(project.id, 'OWNER')}
                      />
                    </RenderConditional>
                  </div>
                ))}
              </RenderConditional>

              <RenderConditional conditional={form.projectOwners.length === 0}>
                <p className="update-customer-form-field-card-projects-companies-empty">
                  Sem projetos. O convite deve ser feito na tela do projeto.
                </p>
              </RenderConditional>
            </div>
          </div>

          <div className="update-customer-form-field-card-projects">
            <div className="update-customer-form-field-card-projects-title">
              <p>Visitante</p>
              <button onClick={() => state.handleOpenModal('VISITOR')}>Incluir Projetos</button>
            </div>
            <div className="update-customer-form-field-card-projects-companies">
              <RenderConditional conditional={Boolean(form.projectVisitors.length === 0)}>
                <p className="update-customer-form-field-card-projects-companies-empty">
                  Sem projetos. O convite deve ser feito na tela do projeto.
                </p>
              </RenderConditional>

              <RenderConditional conditional={Boolean(form.projectVisitors.length > 0)}>
                {form.projectVisitors.map((project) => (
                  <div
                    key={project.id}
                    className="update-customer-form-field-card-projects-companies-title"
                  >
                    {project.title}{' '}
                    <RenderConditional conditional={option === 'edição'}>
                      <Icons.TrailingIcon
                        style={{ cursor: 'pointer' }}
                        onClick={() => state.handleRemoveProject(project.id, 'VISITOR')}
                      />
                    </RenderConditional>
                  </div>
                ))}
              </RenderConditional>
            </div>
          </div>
          <div className="update-customer-container-buttons">
            <button
              className="update-customer-container-buttons-reset"
              onClick={state.handleResetForm}
            >
              Limpar
            </button>

            <div className="update-customer-container-buttons-group">
              <button
                className="update-customer-container-buttons-reset"
                onClick={() => router.back()}
              >
                Cancelar
              </button>

              <button
                disabled={!state.disabled}
                className="update-customer-container-buttons-save"
                onClick={state.isLoading ? null : state.handleSubmit}
              >
                {state.isLoading ? <CustomSpinner /> : 'Salvar'}
              </button>
            </div>
          </div>
        </RenderConditional>
      </div>

      <AddProjectModal
        type="ADMIN"
        open={state.openModal}
        onSubmit={state.handleAddProject}
        onClose={() => state.setOpenModal(false)}
        projectExistsIds={state.projectExistsIds || []}
      />
    </NewContainerLayout>
  );
}
