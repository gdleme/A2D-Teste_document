'use client';

import 'moment/locale/pt-br';

import moment from 'moment';

import { StyledAccessReport } from '../components/AccessReportComponents';
import { month } from '../components/AccessReportsDataGraficData';
import { AccessReportsGrafic } from '../components/AccessReportsGrafic';
import { useAccessReportsOrders } from './useAccessReportsOrders';

import { FloatingActionButton } from '@/components/FloatingActionButton';
import { ArrowLeft, TableTag } from '@/components/Icon/Icons';
import { CardNewTable } from '@/components/Tables/CardTable';

export default function AccessReportsOrders() {
  const state = useAccessReportsOrders();

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso aos pedidos">
      <StyledAccessReport.Header>
        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Pedidos</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue>
            {state.order.project?.percentage ?? 0}%{' '}
            {Number(state.order.project?.percentage ?? 0) > 0 && <TableTag />}
          </StyledAccessReport.CardValue>
          <StyledAccessReport.CardItem>
            Aumento em relação ao mês anterior
          </StyledAccessReport.CardItem>

          <StyledAccessReport.CardLink style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 100 }}>Pedidos</span> <ArrowLeft />{' '}
              {state.order.project?.current_month_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 100 }}>Tasks</span> <ArrowLeft />{' '}
              {state.order.project?.current_month_task_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <StyledAccessReport.Card style={{ flex: 2 }}>
          <StyledAccessReport.CardTitle>Top pedido</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue style={{ fontSize: 30 }}>
            {state.order.top_project?.project_name ?? ''}
          </StyledAccessReport.CardValue>

          <StyledAccessReport.CardLink style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 120 }}>Acessos no mês</span> <ArrowLeft />{' '}
              {state.order.top_project?.current_month_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 120 }}>Total de acessos</span> <ArrowLeft />{' '}
              {state.order.top_project?.total_project_view_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <div style={{ width: '200%' }} />
      </StyledAccessReport.Header>

      <StyledAccessReport.Grafic>
        <div>
          <AccessReportsGrafic
            data={state.graficOrders}
            title="Pedidos"
            filters={state.filtersOrder}
            onChange={state.setFilterOrder}
          />

          <div>
            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {month[state.data.month?.month?.trim()]}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {state.data.month?.count ?? '0000'} pedidos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>

            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {moment(state.data.day?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {state.data.day?.count ?? '0000'} pedidos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>
          </div>
        </div>
      </StyledAccessReport.Grafic>
      <div style={{ height: 25 }} />
      <CardNewTable
        title="Pedidos"
        data={state.projects}
        isLoading={state.isLoading}
        columns={state.ordersColumns}
        onChangeSearch={state.setSearch}
        onExport={state.handleExportTable}
        onSelectionChange={state.setSelectedOrders}
        description="Clique sobre nome do usuário para ver suas informações personalizadas."
      />

      <FloatingActionButton />
    </StyledAccessReport.ContainerLayout>
  );
}
