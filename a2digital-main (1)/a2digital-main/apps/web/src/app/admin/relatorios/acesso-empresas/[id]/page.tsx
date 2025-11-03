'use client';

import moment from 'moment';

import { StyledAccessReport } from '../../components/AccessReportComponents';
import { useAccessReportsCompany } from './useAccessReportsCompany';
import 'moment/locale/pt-br';
import { month } from '../../components/AccessReportsDataGraficData';
import { AccessReportsGrafic } from '../../components/AccessReportsGrafic';

import { RenderConditional } from '@/components';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { CardNewTable } from '@/components/Tables/CardTable';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export default function AccessReportsCompany() {
  const { xl } = useMediaQuery();
  const { company, ...state } = useAccessReportsCompany();

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso de empresa">
      <RenderConditional conditional={true}>
        <StyledAccessReport.Header>
          <StyledAccessReport.Card style={{ height: 'auto' }}>
            <StyledAccessReport.CardTitle>Empresa</StyledAccessReport.CardTitle>
            <StyledAccessReport.CardValue>
              {company?.name ?? 'Nome nome nome '}
            </StyledAccessReport.CardValue>

            <StyledAccessReport.CardItem style={{ color: '#131313' }}>
              {company?.document ?? '00.000.000/0001-00'}
            </StyledAccessReport.CardItem>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 25 }}>
              <StyledAccessReport.CardCompanyDetail>
                Pedidos: {company.total_projects ?? '0000'}
              </StyledAccessReport.CardCompanyDetail>

              <StyledAccessReport.CardCompanyDetail>
                Acessos: {company.total_access ?? '0000'}
              </StyledAccessReport.CardCompanyDetail>

              <StyledAccessReport.CardCompanyDetail>
                Usuários: {company.total_users ?? '0000'}
              </StyledAccessReport.CardCompanyDetail>

              <StyledAccessReport.CardCompanyDetail>
                Pedidos mais acessado:{' '}
                {company.most_accessed_project_name ?? 'Nenhum pedido acessado'}
              </StyledAccessReport.CardCompanyDetail>
            </div>
          </StyledAccessReport.Card>
        </StyledAccessReport.Header>

        <StyledAccessReport.Grafic>
          <div>
            <AccessReportsGrafic
              data={state.accessGrafic}
              title="Acesso"
              filters={state.filtersAccess}
              onChange={state.setFilterAccess}
            />

            <div>
              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {month[state.accessLogs.month?.month]}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.accessLogs.month?.count ?? '0000'} acessos
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>

              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {state.accessLogs.day &&
                      moment(state.accessLogs.day?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.accessLogs.day?.count ?? '0000'} acessos
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>
            </div>
          </div>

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
                  <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 18 }}>
                    {state.orderLogs.month?.project_name ?? 'Nenhum pedido acessado'}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {moment(state.orderLogs.month?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>

              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 18 }}>
                    {state.orderLogs.day?.project_name ?? 'Nenhum pedido acessado'}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {moment(state.orderLogs.day?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>
            </div>
          </div>
        </StyledAccessReport.Grafic>

        <div
          style={{ display: 'flex', flexDirection: xl ? 'column' : 'row', gap: 25, marginTop: 25 }}
        >
          <div style={{ flex: '1 1 50%' }}>
            <CardNewTable
              title="Pedidos"
              data={state.orders}
              columns={state.ordersColumns}
              isLoading={state.isLoadingOrders}
              description="Quantidade de acessos"
              onExport={state.handleExportOrderTable}
              onSelectionChange={state.setSelectedOrders}
            />
          </div>

          <div style={{ flex: '1 1 50%' }}>
            <CardNewTable
              title="Usuários"
              data={state.users}
              columns={state.usersColumns}
              isLoading={state.isLoadingUsers}
              onExport={state.handleExportUserTable}
              onSelectionChange={state.setSelectedUsers}
              description="Extrato de acessos do usuário"
            />
          </div>
        </div>
      </RenderConditional>
      <FloatingActionButton />
    </StyledAccessReport.ContainerLayout>
  );
}
