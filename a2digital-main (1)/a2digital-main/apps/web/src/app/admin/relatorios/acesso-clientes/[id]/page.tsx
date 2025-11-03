'use client';

import 'moment/locale/pt-br';
import moment from 'moment';

import { StyledAccessReport } from '../../components/AccessReportComponents';
import { month } from '../../components/AccessReportsDataGraficData';
import { AccessReportsGrafic } from '../../components/AccessReportsGrafic';
import { useAccessReportsUser } from './useAccessReportsUser';

import { RenderConditional } from '@/components';
import { FloatingActionButton } from '@/components/FloatingActionButton';
import { CardNewTable } from '@/components/Tables/CardTable';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export default function AccessReportsUser() {
  const { xl } = useMediaQuery();
  const { user, names, ...state } = useAccessReportsUser();

  const firstName = names[0];
  const lastName = names.slice(1).join(' ');

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso de usuário">
      <RenderConditional conditional={!!user?.id}>
        <StyledAccessReport.Header>
          <StyledAccessReport.Card>
            <StyledAccessReport.CardTitle>Usuário</StyledAccessReport.CardTitle>
            <StyledAccessReport.CardValue>{firstName}</StyledAccessReport.CardValue>

            <StyledAccessReport.CardItem style={{ color: '#131313' }}>
              {lastName}
            </StyledAccessReport.CardItem>

            <StyledAccessReport.CardItems>
              <StyledAccessReport.CardItem>{user?.company?.name}</StyledAccessReport.CardItem>
              <StyledAccessReport.CardItem>
                {/* {user?.departments?.map((item) => item.title).join(', ')} */}
                Departamentos
              </StyledAccessReport.CardItem>
              <StyledAccessReport.CardItem>{user?.role}</StyledAccessReport.CardItem>
            </StyledAccessReport.CardItems>
          </StyledAccessReport.Card>

          <StyledAccessReport.Card>
            <StyledAccessReport.CardTitle>Acessos</StyledAccessReport.CardTitle>
            <StyledAccessReport.CardValue>
              {user?.count?.logs ?? '0000'}
            </StyledAccessReport.CardValue>

            <StyledAccessReport.CardItems style={{ position: 'absolute', bottom: 24 }}>
              <StyledAccessReport.CardItem>
                Último acesso: {moment(user?.updatedAt).format('DD/MM/YYYY')}
              </StyledAccessReport.CardItem>
              <StyledAccessReport.CardItem>
                Primeiro acesso: {moment(user?.createdAt).format('DD/MM/YYYY')}
              </StyledAccessReport.CardItem>
            </StyledAccessReport.CardItems>
          </StyledAccessReport.Card>
          <div style={{ width: '140%' }} />
        </StyledAccessReport.Header>

        <StyledAccessReport.Grafic type="user">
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
                    {month[state.access?.month?.month]}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.access?.month?.count ?? '0000'} acessos
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>

              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {state.access?.day && moment(state.access?.day?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.access?.day?.count ?? '0000'} acessos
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
                    {state.order?.month?.project_name ?? 'Nenhum pedido acessado'}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.order?.month && moment(state.order?.month?.date).format('DD/MM/YYYY')}
                  </StyledAccessReport.CardDetailValues>
                </div>
              </StyledAccessReport.CardDetails>

              <StyledAccessReport.CardDetails>
                <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
                <div>
                  <StyledAccessReport.CardDetailSubTitle>
                    {state.order?.day?.project_name ?? 'Nenhum pedido acessado'}
                  </StyledAccessReport.CardDetailSubTitle>
                  <StyledAccessReport.CardDetailValues>
                    {state.order?.day && moment(state.order?.day?.date).format('DD/MM/YYYY')}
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
              title="Acessos"
              numberOfRows={15}
              data={state.accessLogs}
              columns={state.accessColumns}
              isLoading={state.isLoadingAccessLogs}
              onSelectionChange={state.setSelectedAccess}
              onExport={state.handleExportAccessTable}
              description="Extrato de acessos do usuário"
            />
          </div>
          <div style={{ flex: '1 1 50%' }}>
            <CardNewTable
              title="Pedidos"
              numberOfRows={15}
              data={state.orderLogs}
              columns={state.ordersColumns}
              isLoading={state.isLoadingOrderLogs}
              onExport={state.handleExportOrderTable}
              onSelectionChange={state.setSelectedOrder}
              description="Extrato de pedidos acessados"
            />
          </div>
        </div>
      </RenderConditional>

      <FloatingActionButton />
    </StyledAccessReport.ContainerLayout>
  );
}
