'use client';

import { useListCustomers } from '@/app/clientes/listagem/useListCustomers';
import { SearchIcon } from '@/components/Icon/Icons';
import { ConfirmDeleteModal } from '@/components/Modals/ConfirmDeleteModal';
import { SuccessDeleteModal } from '@/components/Modals/SuccessDeleteModal';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import { NewDescription, NewTitle } from '@/components/ui/Title';

import './styles.css';
import { ROUTERS } from '@/schemas/Routes';
import { useRouter } from '@bprogress/next';

interface Props {
  searchParams: { search: string; option: string };
}
export default function ({ searchParams }: Props) {
  const router = useRouter();
  const { data, columns, search, ...state } = useListCustomers({
    searchParams
  });

  return (
    <NewContainerLayout>
      <NewCard>
        <NewTitle>Gestão de acessos</NewTitle>
        <NewDescription>Cadastramento e gestão de usuários.</NewDescription>
      </NewCard>

      <div className="customers-list-tabs">
        <p className="customers-list-tabs-active">Usuários</p>
        <p onClick={() => router.push(ROUTERS.CUSTOMER.CREATE)}>Cadastrar</p>
      </div>

      <NewCard style={{ padding: 20 }}>
        <div className="customers-list-header-table">
          <p>Listagem de usuários cadastrados.</p>

          <div className="search">
            <input placeholder="Buscar" value={search} onChange={state.handleChangeSearch} />
            <SearchIcon />
          </div>
        </div>
        <ResponsiveTable
          rows={data}
          columns={columns}
          numberOfRows={10}
          searchTerm={search}
          isLoading={state.isLoading}
        />
        <div className="customers-list-see-all">
          <p>{state.total} usuários cadastros</p>
          <button onClick={state.handleShowAllUsers}>Ver todos os cadastros</button>
        </div>
      </NewCard>

      <ConfirmDeleteModal
        type="customer"
        title="exclusão de usuário?"
        onSubmit={state.handleDeleteUser}
        open={state.showConfirmDeleteUser}
        isLoading={state.isLoadingDeleteUser}
        onClose={() => state.setShowConfirmDeleteUser(false)}
        description="Confirma exclusão de usuário? O usuário não poderá mais acessar a plataforma."
      />
      <SuccessDeleteModal
        title="Usuário excluído com"
        open={state.showSuccessDeleteUser}
        onClose={() => state.setShowSuccessDeleteUser(false)}
      />
    </NewContainerLayout>
  );
}
