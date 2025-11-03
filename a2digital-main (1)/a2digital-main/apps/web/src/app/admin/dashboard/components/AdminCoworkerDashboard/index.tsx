'use client';

import { useRouter } from 'next/navigation';

import { useAdminCoworkerDashboard } from './useAdminCoworkerDashboard';

import { CustomerDashboardComponent } from '@/app/dashboard/components/CustomerDashboard';
import { DeleteModal, RenderConditional } from '@/components';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { CustomSpinner } from '@/components/Spinner';
import { CardNewTable } from '@/components/Tables/CardTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import type { IListProjectsData } from '@/schemas';
import type { ListGovernance } from '@/schemas/Governance';
import { ROUTERS } from '@/schemas/Routes';

export function AdminCoworkerDashboard() {
  const router = useRouter();
  const state = useAdminCoworkerDashboard();

  return (
    <NewContainerLayout>
      <RenderConditional conditional={!state.customerDashboard}>
        <CardNewTable<ListGovernance>
          hasOnClickIcon={true}
          onClickTitle="Governança"
          secondButtonTitle="Todos"
          title="Governança Societária"
          columns={state.governancesColumns}
          isLoading={state.isLoadingGovernances}
          data={state.governances?.slice(0, 3) ?? []}
          onExport={state.handleExportGovernancesTable}
          description="Solicitados pelas empresas já integradas"
          onClick={() => router.push(ROUTERS.GOVERNANCE.CREATE)}
          secondButtonClick={() => router.push(ROUTERS.GOVERNANCE.LIST)}
        />

        <CardNewTable<IListProjectsData>
          onClickTitle="Todos"
          columns={state.ordersColumns}
          isLoading={state.isLoadingProjects}
          title="Pedidos e Inclusão de documentos"
          data={state.projects?.slice(0, 3) ?? []}
          onExport={state.handleExportOrdersTable}
          onClick={() => router.push(ROUTERS.ORDER.ADMIN_LIST)}
          description="Solicitados pelas empresas já integradas"
        />
        <NewCard className="admin-dashboard-selected-container-company" style={{ padding: 20 }}>
          <div className="admin-dashboard-selected-company">
            <Autocomplete
              value={state.company}
              options={state.companies}
              onChange={state.handleCompanyChange}
              placeholder="Indique o cliente para ver sua dashboard"
            />
          </div>
          <button
            className="button-company"
            disabled={!state.company?.id}
            onClick={state.handleSubmitViewDashCustomer}
          >
            {state.isLoadingDashboardCustomer ? <CustomSpinner /> : 'DASH DO CLIENTE'}
          </button>
        </NewCard>
        <DeleteModal
          type="governance"
          name={state.governance?.legal_name}
          onSubmit={state.handleDeleteGovernance}
          loading={state.isLoadingDeleteGovernance}
          open={state.deleteGovernanceConfirmationModalOpen}
          onCancel={() => state.setDeleteGovernanceConfirmationModalOpen(false)}
        />
      </RenderConditional>

      <RenderConditional conditional={Boolean(state.customerDashboard)}>
        <div className="admin-dashboard-container-customer">
          <h2>{state.company?.name}</h2>
          <button onClick={state.handleClearCompany}>Voltar</button>
        </div>
        <CustomerDashboardComponent dashboard={state.customerDashboard} type="ADMIN" />
      </RenderConditional>
    </NewContainerLayout>
  );
}
