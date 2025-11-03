'use client';

import { capitalize } from '@mui/material';
import moment from 'moment';

import { StyledAccessReport } from '../components/AccessReportComponents';
import { AccessReportsGrafic } from '../components/AccessReportsGrafic';
import { useAccessReportsUsers } from './useAccessReportsUsers';

import { ArrowLeft, TableTag } from '@/components/Icon/Icons';
import { CardNewTable } from '@/components/Tables/CardTable';
import { useGetAllUserCompleteReports } from '@/hooks/useAccessReports';

import 'moment/locale/pt-br';

export default function () {
  const state = useAccessReportsUsers();
  const { data: card } = useGetAllUserCompleteReports();

  return (
    <StyledAccessReport.ContainerLayout title="Relatórios de acesso de usuários">
      <StyledAccessReport.Header>
        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Usuários</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue>
            {card.user?.percentage ?? '0%'} {card.user?.percentage !== '0%' && <TableTag />}
          </StyledAccessReport.CardValue>
          <StyledAccessReport.CardItem>
            Aumento em relação
            <br />
            ao mês anterior
          </StyledAccessReport.CardItem>

          <StyledAccessReport.CardLink>
            Número atual total <ArrowLeft /> {card.user?.active_total ?? '00000'}
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Top usuário - externo</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue style={{ fontSize: 28 }}>
            {card.external?.name ?? ''}
          </StyledAccessReport.CardValue>

          <StyledAccessReport.CardItems>
            <StyledAccessReport.CardItem>
              {card.external?.company_name ?? ''}
            </StyledAccessReport.CardItem>
            <StyledAccessReport.CardItem>
              {card?.external?.departments?.map((item) => item.title)?.join(', ') ?? ''}
            </StyledAccessReport.CardItem>
            <StyledAccessReport.CardItem>{card?.external?.role}</StyledAccessReport.CardItem>
          </StyledAccessReport.CardItems>

          <StyledAccessReport.CardLink>
            Acesso total no mês <ArrowLeft /> {card.external?.access_total ?? '00000'}
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>

        <StyledAccessReport.Card>
          <StyledAccessReport.CardTitle>Top usuário - interno</StyledAccessReport.CardTitle>
          <StyledAccessReport.CardValue style={{ fontSize: 28 }}>
            {card.internal?.name ?? ''}
          </StyledAccessReport.CardValue>

          <StyledAccessReport.CardItems>
            <StyledAccessReport.CardItem>
              {card?.internal?.departments?.map((item) => item.name)?.join(', ') ?? ''}
            </StyledAccessReport.CardItem>
            <StyledAccessReport.CardItem>{card.internal?.role ?? ''}</StyledAccessReport.CardItem>
          </StyledAccessReport.CardItems>

          <StyledAccessReport.CardLink>
            Acesso total no mês <ArrowLeft /> {card.internal?.access_total ?? '00000'}
          </StyledAccessReport.CardLink>
        </StyledAccessReport.Card>
      </StyledAccessReport.Header>

      <StyledAccessReport.Grafic type="user">
        <div>
          <AccessReportsGrafic
            title="Acessos"
            data={state.accessChart}
            filters={state.filtersAccess}
            onChange={state.setFilterAccess}
          />

          <div>
            <StyledAccessReport.CardDetails style={{ height: 128 }}>
              <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {capitalize(moment(state.access.month?.date).format('MMMM'))}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues>
                  {state.access.month?.count ?? '0000'} acessos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>

            <StyledAccessReport.CardDetails style={{ height: 128 }}>
              <StyledAccessReport.CardDetailTitle>Top dia</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle>
                  {moment(state.access.day?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues style={{ color: '#454545' }}>
                  {state.access.day?.count ?? '0000'} acessos
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>
          </div>
        </div>

        <div>
          <AccessReportsGrafic
            title="Pedidos"
            data={state.orderChart}
            filters={state.filtersOrder}
            onChange={state.setFilterOrder}
          />

          <div>
            <StyledAccessReport.CardDetails style={{ height: 128 }}>
              <StyledAccessReport.CardDetailTitle>Top mês</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 16, color: '#734A00' }}>
                  {state.order.month?.project_name ?? ''}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues style={{ color: '#FFA500' }}>
                  {moment(state.order.month?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>

            <StyledAccessReport.CardDetails style={{ height: 128 }}>
              <StyledAccessReport.CardDetailTitle>Top ano</StyledAccessReport.CardDetailTitle>
              <div>
                <StyledAccessReport.CardDetailSubTitle style={{ fontSize: 16, color: '#FFA500' }}>
                  {state.order.day?.project_name ?? ''}
                </StyledAccessReport.CardDetailSubTitle>
                <StyledAccessReport.CardDetailValues style={{ color: '#454545' }}>
                  {moment(state.order.day?.date).format('DD/MM/YYYY')}
                </StyledAccessReport.CardDetailValues>
              </div>
            </StyledAccessReport.CardDetails>
          </div>
        </div>
      </StyledAccessReport.Grafic>
      <div style={{ height: 25 }} />
      <CardNewTable
        numberOfRows={15}
        title="Usuários"
        data={state.users}
        isLoading={state.isLoading}
        columns={state.usersColumns}
        onExport={state.handleExportTable}
        onSelectionChange={state.setSelectedUsers}
        onChangeSearch={(value) => state.setSearch(value)}
        description="Clique sobre nome do usuário para ver suas informações personalizadas."
      />
    </StyledAccessReport.ContainerLayout>
  );
}
