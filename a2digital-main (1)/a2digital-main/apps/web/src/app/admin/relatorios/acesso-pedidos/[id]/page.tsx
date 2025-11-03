'use client';

import { capitalize } from '@mui/material';
import moment from 'moment';

import { StyledAccessReport } from '../../components/AccessReportComponents';
import { AccessReportsGrafic } from '../../components/AccessReportsGrafic';
import { useAccessReportsOrder } from './useAccessReportsOrder';

import { RenderConditional } from '@/components';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { CardNewTable } from '@/components/Tables/CardTable';
import 'moment/locale/pt-br';

export default function AccessReportsOrder() {
  const { orders, ordersColumns, chart, ...state } = useAccessReportsOrder();

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso ao pedido">
      <RenderConditional conditional={true}>
        <StyledAccessReport.Header>
          <StyledAccessReport.Card>
            <StyledAccessReport.CardTitle>Pedido</StyledAccessReport.CardTitle>
            <StyledAccessReport.CardValue>
              {state.project.title ?? 'Nome'}
            </StyledAccessReport.CardValue>

            <div style={{ display: 'flex', position: 'absolute', gap: 25, bottom: 25 }}>
              <StyledAccessReport.CardOrderDetail>
                Acessos: {state.project.total_access ?? '0000'}
              </StyledAccessReport.CardOrderDetail>

              <StyledAccessReport.CardOrderDetail>
                Empresa: {state.project.company_name ?? ''}
              </StyledAccessReport.CardOrderDetail>

              <StyledAccessReport.CardOrderDetail>
                Usuário com mais acesso:{' '}
                {state.project.most_accessed_user_name ?? 'Nenhum usuário acessou o peido'}
              </StyledAccessReport.CardOrderDetail>
            </div>
          </StyledAccessReport.Card>
        </StyledAccessReport.Header>

        <StyledAccessReport.Grafic style={{ marginBottom: 70 }}>
          <div>
            <AccessReportsGrafic
              data={state.graficOrders}
              title="Acessos"
              filters={state.filtersOrder}
              onChange={state.setFilterOrder}
            />

            <div>
              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {chart.month && capitalize(moment(chart.month?.date).format('MMMM'))}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {chart.month?.count ?? '0000'} acessos
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>

              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top ano</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {chart.day && moment(chart.day?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {chart.day?.count ?? '0000'} acessos
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>
            </div>
          </div>
        </StyledAccessReport.Grafic>
        <div style={{ height: 25 }} />
        <CardNewTable
          title="Pedidos"
          data={orders}
          columns={ordersColumns}
          isLoading={state.isLoading}
          onExport={state.handleExportTable}
          onSelectionChange={state.setSelectedOrderIds}
          description="Extrato de acessos a pedidos."
        />
      </RenderConditional>
      <FloatingActionButton />
    </StyledAccessReport.ContainerLayout>
  );
}
