'use client';

import { useRouter } from 'next/navigation';

import { useAdminDashboard } from './useAdminDashboard';

import { CustomerDashboardComponent } from '@/app/dashboard/components/CustomerDashboard';
import { Button, DeleteModal, RenderConditional } from '@/components';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ConfirmDeleteModal } from '@/components/Modals/ConfirmDeleteModal';
import { ConfirmLicenseTypeModal } from '@/components/Modals/ConfirmModal';
import { CustomSpinner } from '@/components/Spinner';
import { CardNewTable } from '@/components/Tables/CardTable';
import { NewCard, NewContainerLayout } from '@/components/ui/ContainerLayout';
import type { Banner, Company, IListProjectsData, User } from '@/schemas';
import type { ListGovernance } from '@/schemas/Governance';
import type { LicenseType } from '@/schemas/LicenseType';
import { ROUTERS } from '@/schemas/Routes';
import './styles.css';
import { ExportIcon } from '@/components/Icon/Icons';
import { ResponsiveTableOrders } from '@/components/Tables/ResponsiveTableOrders';

export function AdminDashboard() {
  const router = useRouter();
  const state = useAdminDashboard();

  return (
    <NewContainerLayout>
      <RenderConditional conditional={!state.customerDashboard}>
        <div className="admin-dashboard-header">
          <div className="admin-dashboard-card">
            <p>Projetos</p>

            <h1>{state.totalOrders}</h1>

            <h3>{Number(state.projectConclusion).toFixed(0)}% Concluídas</h3>
          </div>

          <div className="admin-dashboard-card">
            <p>Usuários</p>

            <h1>{state.totalUsers}</h1>

            <h3>{state.activeUsersPercentage.toFixed(0)}% Ativos</h3>
          </div>

          <div className="admin-dashboard-card">
            <p>Governanças</p>

            <h1>5</h1>

            <h3>{state.activeGovernancePercentage.toFixed(0)}% Ativos</h3>
            <h3>{state.inactiveGovernancePercentage.toFixed(0)}% Inativas</h3>
          </div>

          <div className="admin-dashboard-card admin-dashboard-card-tasks">
            <div>
              <p>Tarefas</p>
              <h1>5</h1>
            </div>

            <div>
              <h3>100% A iniciar</h3>
              <h3>0% Em andamento</h3>
              <h3>0% Concluídas</h3>
            </div>
          </div>

          <div className="admin-dashboard-card">
            <p>Empresas</p>

            <h1>5</h1>

            <h3 style={{ color: '#734A00' }}>Total de emp. integradas</h3>
          </div>
        </div>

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

        <NewCard style={{ padding: 20 }}>
          <div className="flex flex-wrap justify-between">
            <div>
              <div className="admin-dashboard-order-title">Pedidos</div>
            </div>

            <div style={{ display: 'flex', gap: 16 }}>
              {/* <div>
                <ExportIcon /> Exportar
              </div>

              <RenderConditional conditional={showExportModal}>
                <div
                  ref={modalRef}
                  style={{ top: positionModal?.top + 40, left: positionModal?.left }}
                >
                  <p>Exportar como ➜</p>
                  <div>CSV</div>
                  <div>PDF</div>
                </div>
              </RenderConditional> */}

              <Button onClick={() => router.push(ROUTERS.ORDER.ADMIN_LIST)}>Todos</Button>
            </div>
          </div>
          <ResponsiveTableOrders
            selectedRows={[]}
            numberOfRows={15}
            hasPagination={false}
            openRows={state.openRows}
            columns={state.orderColumns}
            isLoading={state.isLoadingOrders}
            openSubRows={state.openSubRows}
            openSubSubRows={state.openSubSubRows}
            rows={state.companiesWithProjects.slice(0, 3)}
          />
        </NewCard>

        <CardNewTable<Company>
          title="Empresas"
          hasOnClickIcon={true}
          secondButtonTitle="Todos"
          onClickTitle="Integração"
          columns={state.companiesColumns}
          isLoading={state.isLoadingCompanies}
          onClick={state.handleUpdateCompany}
          onSelectionChange={state.setCompanyIds}
          data={state.companies?.slice(0, 3) ?? []}
          onExport={state.handleExportCompaniesTable}
          description="Solicitados pelas empresas já integradas"
          secondButtonClick={() => router.push(ROUTERS.A2_LIST_USERS + '?type=management')}
        />

        <CardNewTable<User>
          title="Usuários"
          hasOnClickIcon={true}
          onClickTitle="Usuário"
          secondButtonTitle="Todos"
          columns={state.usersColumns}
          isLoading={state.isLoadingUsers}
          checkBoxStyle={{ marginRight: 15 }}
          data={state.users?.slice(0, 3) ?? []}
          onExport={state.handleExportUsersTable}
          onClick={() => router.push(ROUTERS.A2_REGISTER_USER)}
          description="Solicitados pelas empresas já integradas"
          secondButtonClick={() => router.push(ROUTERS.A2_LIST_USERS)}
        />
        <CardNewTable<(typeof state.prices)[0]>
          onClickTitle="Lista"
          hasOnClickIcon={true}
          secondButtonTitle="Todos"
          columns={state.pricesColumns}
          isLoading={state.isLoadingPrices}
          title="Lista de serviços e valores"
          data={state.prices?.slice(0, 3) ?? []}
          onExport={state.handleExportPricesTable}
          onClick={() => router.push(ROUTERS.REGISTER_PRICE)}
          description="Praticados pela A2 Soluções Inteligentes"
          secondButtonClick={() => router.push(ROUTERS.LIST_PRICE)}
        />

        <CardNewTable<Banner>
          title="Marketing"
          onClickTitle="Banner"
          hasOnClickIcon={true}
          secondButtonTitle="Todos"
          columns={state.bannersColumns}
          isLoading={state.isLoadingBanners}
          data={state.banners?.slice(0, 3) ?? []}
          onExport={state.handleExportBannersTable}
          onClick={() => router.push(ROUTERS.REGISTER_BANNER)}
          description="Banners publicados para dash do cliente."
          secondButtonClick={() => router.push(ROUTERS.LIST_BANNER)}
        />
        <CardNewTable<ListGovernance>
          hasOnClickIcon={true}
          onClickTitle="Governança"
          secondButtonTitle="Todos"
          title="Governança Societária"
          columns={state.governancesColumns}
          isLoading={state.isLoadingGovernances}
          data={state.governances?.slice(0, 3) ?? []}
          onExport={state.handleExportGorvenancesTable}
          description="Solicitados pelas empresas já integradas"
          onClick={() => router.push(ROUTERS.GOVERNANCE.CREATE)}
          secondButtonClick={() => router.push(ROUTERS.GOVERNANCE.LIST)}
        />
        <CardNewTable<LicenseType>
          hasOnClickIcon={true}
          secondButtonTitle="Todos"
          title="Licenças e Alvarás"
          buttonStyle={{ width: 200 }}
          onClickTitle="Licença ou Alvará"
          columns={state.licensesColumns}
          isLoading={state.isLoadingLicenses}
          onExport={state.handleExportLicensesTable}
          onClick={() => router.push(ROUTERS.LICENSES.CREATE)}
          secondButtonClick={() => router.push(ROUTERS.LICENSES.LIST)}
          data={(state.licenses?.slice(0, 3) ?? []) as unknown as LicenseType[]}
          description="Cadastradas pela A2 para serem incluídas nas governanças"
        />

        <FloatingActionButton />

        <ConfirmLicenseTypeModal
          open={state.showDeleteLicenseModal}
          onSubmit={state.handleDeleteLicense}
          isLoading={state.isLoadingDeletedLicense}
          onClose={() => state.setShowDeleteLicenseModal(false)}
        />

        <DeleteModal
          type="governance"
          name={state.governance?.legal_name}
          onSubmit={state.handleDeleteGovernance}
          loading={state.isLoadingDeleteGovernance}
          open={state.deleteGovernanceConfirmationModalOpen}
          onCancel={() => state.setDeleteGovernanceConfirmationModalOpen(false)}
        />

        <ConfirmDeleteModal
          type="customer"
          title="exclusão de usuário?"
          onSubmit={state.handleDeleteUser}
          open={state.showDeleteUserModal}
          isLoading={state.isLoadingDeleteUser}
          onClose={() => state.setShowDeleteUserModal(false)}
          description="Confirma exclusão de usuário? O usuário não poderá mais acessar a plataforma."
        />
        <ConfirmDeleteModal
          type="banner"
          title="exclusão de marketing?"
          onSubmit={state.handleDeleteBanner}
          open={state.showDeleteBannerModal}
          isLoading={state.isLoadingDeleteBanner}
          onClose={() => state.setShowDeleteBannerModal(false)}
        />
      </RenderConditional>

      <RenderConditional conditional={Boolean(state.customerDashboard)}>
        <div className="admin-dashboard-container-customer">
          <h2>{state.company?.name}</h2>
          <button onClick={state.handleClearCompany}>Voltar</button>
        </div>
        <CustomerDashboardComponent
          companyId={state.company?.id}
          dashboard={state.customerDashboard}
          type="ADMIN"
        />
      </RenderConditional>
    </NewContainerLayout>
  );
}
