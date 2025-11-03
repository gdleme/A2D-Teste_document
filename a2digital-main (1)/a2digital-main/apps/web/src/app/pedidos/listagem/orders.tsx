'use client';

import { RenderConditional } from '@/components';
import { BackIcon, CheckIcon, SharedIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { FiltersOrderModal } from '@/components/Modals/FiltersOrderModal';
import { ProgramReportOrderModal } from '@/components/Modals/ProgramReportOrderModal';
import { ResponsiveTableOrders } from '@/components/Tables/ResponsiveTableOrders';
import { Sidebar } from '@/components/side-bar';
import { NewCard } from '@/components/ui/ContainerLayout';
import { ContainerCountList, NewDescription, NewTitle } from '@/components/ui/Title';

import './styles.css';
import { ShareProjectModal } from '@/components/Modals/ShareProjectModal';
import { useUser } from '@/hooks/useUser';
import { useRouter } from '@bprogress/next';
import Image from 'next/image';
import { useCustomerOrders } from './useCustomerOrders';

interface Props {
  type: 'CUSTOMER' | 'ADMIN';
  companyId?: string | string[];
}

export function CustomerOrders({ type, companyId }: Props) {
  const { user } = useUser();
  const router = useRouter();
  const state = useCustomerOrders(type, companyId);

  return (
    <div className="container">
      <Sidebar />
      <div className="content">
        <NewCard>
          <BackIcon
            onClick={() => router.back()}
            style={{ margin: '20px 0 10px 0', cursor: 'pointer' }}
          />
          <NewTitle>Gestão de Pedidos</NewTitle>
          <NewDescription>
            Nesta área são relacionados os pedidos para acompanhamento.
          </NewDescription>

          <ContainerCountList>{state.totalProjects} Pedidos</ContainerCountList>
        </NewCard>

        <NewCard>
          <div className="customer-orders-list-filters">
            <div className="customer-orders-list-filters-company">
              <Autocomplete
                hasNotTags={true}
                options={state.companies}
                placeholder="Fonte pagadora"
                value={state.filters.companies as any}
                onChange={(companies) => state.setFilters({ ...state.filters, companies } as any)}
              />
            </div>

            <div className="customer-orders-list-filters-project">
              <Autocomplete
                hasNotTags={true}
                placeholder="Projeto"
                options={state.projects}
                value={state.filters.projects as any}
                onChange={(projects) => state.setFilters({ ...state.filters, projects } as any)}
              />
            </div>

            <div className="customer-orders-list-filters-project">
              <Autocomplete
                hasNotTags={true}
                options={state.scopes}
                placeholder="Pacote"
                value={state.filters.scopes as any}
                onChange={(scopes) => state.setFilters({ ...state.filters, scopes } as any)}
              />
            </div>

            <div className="customer-orders-list-filters-company">
              <Autocomplete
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
                <Image
                  alt="report"
                  onClick={state.handleShowModalExport}
                  src={require('@/assets/images/report.png')}
                  className="orders-viewer-header-icon-upload"
                />
              </RenderConditional>

              <RenderConditional conditional={state.showExport}>
                <div
                  ref={state.showExportRef}
                  style={{
                    top: state.showModalExportDimensions.top,
                    left: state.showModalExportDimensions.left,
                    height: 'auto'
                  }}
                  className="customer-orders-export-container"
                >
                  <div
                    onClick={() => state.handleDownloadExport('XLSX')}
                    className="flex gap-2 mb-2 cursor-pointer"
                  >
                    <p className="customer-orders-export-title">XLSX</p>
                  </div>

                  <div
                    onClick={() => state.handleDownloadExport('CSV')}
                    className="flex gap-2 cursor-pointer"
                  >
                    <p className="customer-orders-export-title">CSV</p>
                  </div>
                </div>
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
            hasPagination={true}
            numberOfRows={state.per}
            openRows={state.openRows}
            onChangePer={state.setPer}
            isLoading={state.isLoading}
            onChangePage={state.setPage}
            openSubRows={state.openSubRows}
            selectedRows={state.selectedRows}
            rows={state.companiesWithProjects}
            openSubSubRows={state.openSubSubRows}
            setSelectedRows={state.setSelectedRows}
            totalPages={Math.ceil(state.totalCompanies / 15)}
            columns={state.columns.filter((column) =>
              state.selectedColumns.includes(column.title || (column.label as string))
            )}
          />
        </NewCard>
      </div>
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
        isLoading={state.isLoadingShareProject}
        onClose={state.handleCloseShareProjectModal}
        onSubmit={(form) => state.handleShareProjectSubmit(form)}
      />
    </div>
  );
}
