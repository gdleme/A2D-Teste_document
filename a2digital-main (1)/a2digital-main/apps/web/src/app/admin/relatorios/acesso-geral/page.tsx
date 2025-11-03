'use client';

import { useRouter } from 'next/navigation';

import { AccessReportsData } from '../components/AccessReportsData';
import { AccessReportsDataGraficData } from '../components/AccessReportsDataGraficData';
import { AccessReportsGrafic } from '../components/AccessReportsGrafic';
import * as Styled from './styles';
import { useAccessReports } from './useAccessReports';

import { FloatingActionButton } from '@/components/FloatingActionButton';
import { CardNewTable } from '@/components/Tables/CardTable';
import { Sidebar } from '@/components/side-bar';
import type { AccessReportCompany, AccessReportUser } from '@/schemas/AccessReport';
import { ROUTERS } from '@/schemas/Routes';

export default function AccessReports() {
  const router = useRouter();

  const { usersColumns, users, companiesColumns, companies, projects, ordersColumns, ...state } =
    useAccessReports();

  return (
    <Styled.Container>
      <Sidebar />
      <Styled.Content>
        <Styled.Title>Relatórios de acesso</Styled.Title>
        <AccessReportsData />

        <Styled.ContainerGrafic>
          <AccessReportsGrafic
            title="Acessos"
            data={state.accessGrafic}
            filters={state.filtersAccess}
            onChange={state.setFilterAccess}
          />
          <AccessReportsGrafic
            title="Pedidos"
            data={state.graficOrders}
            filters={state.filtersOrder}
            onChange={state.setFilterOrder}
          />
        </Styled.ContainerGrafic>

        <AccessReportsDataGraficData />
        <div style={{ height: 25 }} />
        <CardNewTable<AccessReportCompany>
          data={companies}
          title="Empresas"
          columns={companiesColumns}
          onClickTitle="Ver todos"
          isLoading={state.isLoadingCompanies}
          onSelectionChange={state.handleSelectionChange}
          description="Solicitados pelas empresas já integradas"
          onClick={() => router.push(ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_COMPANIES)}
        />
        <div style={{ height: 25 }} />
        <CardNewTable<AccessReportUser>
          data={users}
          title="Usuários"
          columns={usersColumns}
          onClickTitle="Ver todos"
          isLoading={state.isLoadingUsers}
          onSelectionChange={state.handleSelectionChange}
          description="Solicitados pelas empresas já integradas"
          onClick={() => router.push(ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_USERS)}
        />
        <div style={{ height: 25 }} />
        <CardNewTable<(typeof projects)[0]>
          data={projects}
          title="Pedidos"
          columns={ordersColumns}
          onClickTitle="Ver todos"
          isLoading={state.isLoadingCompanies}
          onSelectionChange={state.handleSelectionChange}
          description="Solicitados pelas empresas já integradas"
          onClick={() => router.push(ROUTERS.ACCESS_REPORT.ACCESS_REPORTS_ORDERS)}
        />
      </Styled.Content>

      <FloatingActionButton />
    </Styled.Container>
  );
}
