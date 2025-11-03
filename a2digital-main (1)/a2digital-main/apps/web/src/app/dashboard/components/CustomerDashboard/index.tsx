import Link from 'next/link';

import { RenderConditional } from '@/components';
import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';

import { DashboardCustomerGraphics } from '../DashboardCustomerGraphics';
import { DashboardCustomerHeader } from '../DashboardCustomerHeader';
import './styles.css';
import { useCustomerDashboardComponent } from './useCustomerDashboardComponent';

import { CheckIcon, DownloadIcon, SharedIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { ResponsiveTableOrders } from '@/components/Tables/ResponsiveTableOrders';

import { FiltersOrderModal } from '@/components/Modals/FiltersOrderModal';
import { ProgramReportOrderModal } from '@/components/Modals/ProgramReportOrderModal';
import { ShareProjectModal } from '@/components/Modals/ShareProjectModal';
import { useUser } from '@/hooks/useUser';
import type { CustomerDashboard } from '@/schemas/Dashboard';
import Image from 'next/image';
interface CustomerDashboardComponentProps {
  companyId?: string;
  type: 'CUSTOMER' | 'ADMIN';
  dashboard: CustomerDashboard;
}

export function CustomerDashboardComponent({
  companyId,
  dashboard,
  type = 'CUSTOMER'
}: CustomerDashboardComponentProps) {
  const { user } = useUser();
  const { data, columns, option, ...state } = useCustomerDashboardComponent(
    dashboard,
    type,
    companyId
  );

  return (
    <>
      <RenderConditional
        conditional={user?.role !== 'OWNER' || (user?.hasProjects && user?.role === 'OWNER')}
      >
        <DashboardCustomerHeader
          projects={dashboard?.count_projects}
          companies={dashboard?.count_companies}
          tasks={dashboard?.task_status?.total_tasks}
          projectStatus={{
            opening: dashboard?.project_status?.opening || 0,
            conclusion: dashboard?.project_status?.conclusion || 0,
            inProgress: dashboard?.project_status?.in_progress || 0
          }}
          taskStatus={{
            open: dashboard?.task_status?.open || 0,
            closed: dashboard?.task_status?.closed || 0,
            rejected: dashboard?.task_status?.rejected || 0,
            suspended: dashboard?.task_status?.suspended || 0,
            completed: dashboard?.task_status?.completed || 0,
            in_progress: dashboard?.task_status?.in_progress || 0,
            waiting_for_customer: dashboard?.task_status?.waiting_for_customer || 0
          }}
        />
      </RenderConditional>
      <div className="tabs">
        <RenderConditional
          conditional={user?.role !== 'OWNER' || (user?.hasProjects && user?.role === 'OWNER')}
        >
          <div
            className="w-36 justify-center"
            onClick={() => state.handleOptionChange('pedidos')}
            style={{ background: option === 'pedidos' ? 'white' : 'transparent' }}
          >
            Projetos
          </div>
        </RenderConditional>
        <RenderConditional conditional={state.hasGovernances}>
          <div
            className="w-36 justify-center"
            onClick={() => state.handleOptionChange('governancas')}
            style={{ background: option === 'governancas' ? 'white' : 'transparent' }}
          >
            Governanças
          </div>
          <div
            className="w-36 justify-center"
            onClick={() => state.handleOptionChange('licencas-e-alvaras')}
            style={{ background: option === 'licencas-e-alvaras' ? 'white' : 'transparent' }}
          >
            Licenças e Alvarás
          </div>
        </RenderConditional>
      </div>

      <div className="card-tables">
        <RenderConditional conditional={option !== 'pedidos'}>
          <p className="card-title">{state.description}</p>

          <ResponsiveTable rows={data} columns={columns} checkBoxStyle={{ marginRight: 5 }} />

          <RenderConditional conditional={type === 'CUSTOMER'}>
            <div className="card-tables-link">
              <Link href={state.link}>Ver todos os pedidos</Link>
            </div>
          </RenderConditional>
        </RenderConditional>
        <RenderConditional
          conditional={user?.role !== 'OWNER' || (user?.hasProjects && user?.role === 'OWNER')}
        >
          <RenderConditional conditional={option === 'pedidos'}>
            <div className="customer-orders-list-filters">
              <div className="customer-orders-list-filters-company">
                <Autocomplete
                  sortable={true}
                  hasNotTags={true}
                  options={state.companies}
                  placeholder="Fonte pagadora"
                  value={state.filters.companies as any}
                  onChange={(companies) => state.setFilters({ ...state.filters, companies } as any)}
                />
              </div>

              <div className="customer-orders-list-filters-project">
                <Autocomplete
                  sortable={true}
                  hasNotTags={true}
                  placeholder="Projeto"
                  options={state.projects}
                  value={state.filters.projects as any}
                  onChange={(projects) => state.setFilters({ ...state.filters, projects } as any)}
                />
              </div>

              <div className="customer-orders-list-filters-project">
                <Autocomplete
                  sortable={true}
                  hasNotTags={true}
                  options={state.scopes}
                  placeholder="Pacote"
                  value={state.filters.scopes as any}
                  onChange={(scopes) => state.setFilters({ ...state.filters, scopes } as any)}
                />
              </div>

              <div className="customer-orders-list-filters-company">
                <Autocomplete
                  sortable={true}
                  hasNotTags={true}
                  options={state.tasks}
                  placeholder="Serviço"
                  value={state.filters.tasks as any}
                  onChange={(tasks) => state.setFilters({ ...state.filters, tasks } as any)}
                />
              </div>

              <div className="customer-orders-list-filters-actions">
                <RenderConditional conditional={user?.role !== 'VISITOR'}>
                  <SharedIcon
                    style={{ cursor: 'pointer' }}
                    onClick={state.handleShowModalShareProject}
                  />
                </RenderConditional>

                <RenderConditional conditional={user?.role !== 'VISITOR'}>
                  <DownloadIcon
                    className="dashboard-export-data-icon"
                    onClick={state.handleShowModalExport}
                  />
                  <RenderConditional conditional={state.showExport}>
                    <div
                      ref={state.showExportRef}
                      style={{
                        top: state.showModalExportDimensions.top,
                        left: state.showModalExportDimensions.left,
                        height: 'auto'
                      }}
                      className="dashboard-orders-export-container"
                    >
                      <div
                        onClick={() => state.handleDownloadExport('XLSX')}
                        className="flex gap-2 mb-2 cursor-pointer"
                      >
                        <p className="dashboard-orders-export-title">XLSX</p>
                      </div>

                      <div
                        onClick={() => state.handleDownloadExport('CSV')}
                        className="flex gap-2 cursor-pointer"
                      >
                        <p className="dashboard-orders-export-title">CSV</p>
                      </div>
                    </div>
                  </RenderConditional>
                </RenderConditional>

                <button onClick={state.handleApplyFilters}>
                  {state.hasFilters ? 'Limpar' : 'Filtrar'}
                </button>

                <button onClick={() => state.setShowFilters(true)}>Filtro Avançado</button>
                <RenderConditional conditional={user?.role !== 'VISITOR'}>
                  <button onClick={() => state.setShowReport(true)}>Programar relatório</button>
                </RenderConditional>
                <button onClick={state.handleShowModalColumns}>Colunas</button>

                <RenderConditional conditional={state.showColumns}>
                  <div
                    ref={state.showColumnsRef}
                    style={{
                      top: state.showModalColumnsDimensions.top,
                      left: state.showModalColumnsDimensions.left
                    }}
                    className="customer-orders-list-filters-columns"
                  >
                    <ul>
                      {state.filtersColumns.map((column) => (
                        <li
                          key={column}
                          aria-checked={true}
                          onClick={() => state.handleFilterColumn(column)}
                        >
                          <RenderConditional conditional={state.selectedColumns.includes(column)}>
                            <CheckIcon />
                          </RenderConditional>
                          <span>{column}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RenderConditional>
              </div>
            </div>

            <ResponsiveTableOrders
              numberOfRows={15}
              rows={state.orders as any}
              openRows={state.openRows}
              onChangePage={state.setPage}
              openSubRows={state.openSubRows}
              isLoading={state.isLoadingOrders}
              selectedRows={state.selectedRows}
              openSubSubRows={state.openSubSubRows}
              setSelectedRows={state.setSelectedRows}
              columns={columns.filter((colum) =>
                state.selectedColumns.includes(colum.title || (colum.label as string))
              )}
            />
          </RenderConditional>
        </RenderConditional>
      </div>

      <DashboardCustomerGraphics
        filters={state.filterChart}
        setFilters={state.setFilterChart}
        data={{
          task_status: state.currentDashboard?.task_status || ({} as any),
          tasks_by_date: state.currentDashboard?.tasks_by_date || ({} as any),
          tasks_by_service_uf: state.currentDashboard?.tasks_by_service_uf || ({} as any),
          tasks_by_service_uf_status:
            state.currentDashboard?.tasks_by_service_uf_status || ({} as any)
        }}
      />

      <FiltersOrderModal
        open={state.showFilters}
        onSubmit={state.handleModalApplyFilters}
        onClose={() => state.setShowFilters(false)}
      />
      <ProgramReportOrderModal
        open={state.showReport}
        isLoading={state.createReportIsLoading}
        onClose={() => state.setShowReport(false)}
        onSubmit={(data) => state.handleCreateReport(data)}
      />
      <ShareProjectModal
        open={state.sharedProjectModalOpen}
        isLoading={state.isLoadingProjectShare}
        onClose={state.handleCloseModalShareProject}
        onSubmit={(form) => state.handleShareProjectSubmit(form)}
      />
    </>
  );
}
