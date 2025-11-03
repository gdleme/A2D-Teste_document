'use client';

import 'moment/locale/pt-br';

import moment from 'moment';

import { StyledAccessReport } from '../components/AccessReportComponents';
import { month } from '../components/AccessReportsDataGraficData';
import { useAccessReportsCompanies } from './useAccessReportsCompanies';

import { AccessReportsGrafic } from '@/app/admin/relatorios/components/AccessReportsGrafic';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { ArrowLeft, TableTag } from '@/components/Icon/Icons';
import { CardNewTable } from '@/components/Tables/CardTable';

export default function AccessReportsCompanies() {
  const state = useAccessReportsCompanies();

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso de empresas">
      <StyledAccessReport.Header>
        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Empresas</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue>
            {state.data.companies?.percentage ? state.data.companies?.percentage + '%' : '0%'}{' '}
            {state.data.companies?.percentage > 0 && <TableTag />}
          </StyledAccessReport.CardValue>
          <StyledAccessReport.CardItem>
            Aumento de acessos em relação ao mês anterior
          </StyledAccessReport.CardItem>

          <StyledAccessReport.CardLink style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 100 }}>Empresas</span> <ArrowLeft />{' '}
              {state.data.companies?.company_integration_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 100 }}>Pedidos</span> <ArrowLeft />{' '}
              {state.data.companies?.order_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 100 }}>Acessos</span> <ArrowLeft />{' '}
              {state.data.companies?.access_count ?? '00000'}
            </StyledAccessReport.CardLinkItem>
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Top empresa</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue style={{ fontSize: 28 }}>
            {state.data.top_month_company?.name ?? ''}
          </StyledAccessReport.CardValue>

          <StyledAccessReport.CardLink style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 120 }}>Acessos no mês</span> <ArrowLeft />{' '}
              {state.data.top_month_company?.current_month_count ?? '0000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 120 }}>Total de acessos</span> <ArrowLeft />{' '}
              {state.data.top_month_company?.access_count ?? '0000'}
            </StyledAccessReport.CardLinkItem>

            <StyledAccessReport.CardLinkItem>
              <span style={{ width: 120 }}>Total de pedidos</span> <ArrowLeft />{' '}
              {state.data.top_month_company?.order_count ?? '0000'}
            </StyledAccessReport.CardLinkItem>
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <div style={{ width: '200%' }} />
      </StyledAccessReport.Header>

      <StyledAccessReport.Grafic>
        <div>
          <AccessReportsGrafic
            data={state.accessGrafic}
            title="Acessos"
            filters={state.filtersAccess}
            onChange={state.setFilterAccess}
          />

          <div>
            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {month[state.access.month?.month]}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {state.access.month?.count ?? '0000'} acessos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>

            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {moment(state.access.day?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {state.access.day?.count ?? '0000'} acessos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>
          </div>
        </div>

        <div>
          <AccessReportsGrafic
            data={state.graficOrders}
            title="Pedidos acessados"
            filters={state.filtersOrder}
            onChange={state.setFilterOrder}
          />

          <div>
            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 16 }}>
                  {state.order.month?.project_name ?? 'Nenhum pedido acessado'}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {moment(state.order.month?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>

            <StyledAccessReport.CardDetails>
              <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 16 }}>
                  {state.order.day?.project_name ?? 'Nenhum pedido acessado'}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {moment(state.order.day?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>
          </div>
        </div>
      </StyledAccessReport.Grafic>
      <div style={{ height: 25 }} />
      <CardNewTable
        title="Empresas"
        data={state.companies}
        isLoading={state.isLoading}
        columns={state.companiesColumns}
        onExport={state.handleExportTable}
        onSelectionChange={state.setSelectedCompanies}
        onChangeSearch={(value) => state.setSearch(value)}
        description="Clique sobre nome do usuário para ver suas informações personalizadas."
      />
      <FloatingActionButton />
    </StyledAccessReport.ContainerLayout>
  );
}
