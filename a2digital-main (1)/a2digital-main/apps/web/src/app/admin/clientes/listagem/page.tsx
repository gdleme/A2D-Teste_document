'use client';

import { SearchIcon } from '@/components/Icon/Icons';
import { ConfirmDeleteModal } from '@/components/Modals/ConfirmDeleteModal';
import { SuccessDeleteModal } from '@/components/Modals/SuccessDeleteModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';

import './styles.css';
import { RenderConditional } from '@/components';
import { ROUTERS } from '@/schemas/Routes';
import { useRouter } from '@bprogress/next';
import { useAdminListCustomers } from './useAdminListCustomers';

interface Props {
  searchParams: { search: string; option: string };
}

export default function ({ searchParams }: Props) {
  const router = useRouter();
  const { data, columns, search, ...state } = useAdminListCustomers(searchParams);

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Gestão de acessos</NewTitle>
        <NewDescription>Cadastramento e gestão de usuários.</NewDescription>
      </NewCard>

      <div className="customers-list-tabs">
        <p
          className={state.option === 'clientes' ? 'customers-list-tabs-active' : ''}
          onClick={() => state.handleChangeOption('clientes')}
        >
          Usuários
        </p>
        <p
          className={state.option === 'empresas' ? 'customers-list-tabs-active' : ''}
          onClick={() => state.handleChangeOption('empresas')}
        >
          Empresas
        </p>
        <p onClick={() => router.push(ROUTERS.CUSTOMER.ADMIN_CREATE)}>Cadastrar Usuário</p>
      </div>

      <NewCard style={{ padding: 20 }}>
        <div className="customers-list-header-table">
          <p>{state.title}</p>

          <div className="search">
            <input placeholder="Buscar" value={search} onChange={state.handleChangeSearch} />
            <SearchIcon />
          </div>
        </div>

        <RenderConditional conditional={state.option === 'empresas'}>
          <div className="customers-list-header-table-companies">
            <p>
              <span>Empresas cadastradas:</span> {state.totalCompanies}
            </p>

            <p>
              <span>Empresas integradas:</span> {state.totalCompaniesIntegrations}
            </p>
          </div>
        </RenderConditional>
        <ResponsiveTable
          numberOfRows={10}
          rows={data as any}
          columns={columns as any}
          isLoading={state.isLoading}
        />
      </NewCard>

      <ConfirmDeleteModal
        type="customer"
        title="exclusão de usuário?"
        onSubmit={state.handleDeleteUser}
        open={state.showConfirmDeleteUserModal}
        isLoading={state.isLoadingDeleteUser}
        onClose={() => state.setShowConfirmDeleteUserModal(false)}
        description="Confirma exclusão de usuário? O usuário não poderá mais acessar a plataforma."
      />
      <SuccessDeleteModal
        title="Usuário excluído com"
        open={state.showSuccessDeleteUserModal}
        onClose={() => state.setShowSuccessDeleteUserModal(false)}
      />
    </NewContainerLayout>
  );
}
