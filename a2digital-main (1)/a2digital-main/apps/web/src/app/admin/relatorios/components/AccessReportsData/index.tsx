import { CardUsersData } from '../CardAccessReports';
import * as Styled from './styles';

import { ArrowLeft, TableTag } from '@/components/Icon/Icons';
import { useAccessReportsGetAll } from '@/hooks/useAccessReports';
export function AccessReportsData() {
  const { data } = useAccessReportsGetAll();

  return (
    <Styled.Container>
      <CardUsersData>
        <Styled.UsersDataTitle>Acesso</Styled.UsersDataTitle>
        <Styled.UsersDataCount>
          {data.userAccess?.percentage ?? '0%'} <TableTag width={40} height={40} />
        </Styled.UsersDataCount>
        <Styled.UsersDataDescription>
          Aumento em relação
          <br />
          ao mês anterior
        </Styled.UsersDataDescription>

        <Styled.UsersDataTotals>
          Total de acessos{' '}
          <ArrowLeft width={18} height={18} style={{ marginLeft: 8, marginTop: 4 }} />
          {data.userAccess?.accessTotal ?? '0000'}
        </Styled.UsersDataTotals>
      </CardUsersData>
      <CardUsersData>
        <Styled.UsersDataTitle>Top empresa / acesso</Styled.UsersDataTitle>
        <Styled.UsersDataCount style={{ fontSize: 28 }}>
          {data.companyAccess?.name}
        </Styled.UsersDataCount>
        <Styled.UsersDataDescription>
          Pedidos: {data.companyAccess?.orderCount ?? '00'}
        </Styled.UsersDataDescription>
        <Styled.UsersDataDescription>
          Acesso no mês: {data.companyAccess?.currentMonth ?? '00'}
        </Styled.UsersDataDescription>

        <Styled.UsersDataTotals>
          Total de acessos{' '}
          <ArrowLeft width={18} height={18} style={{ marginLeft: 8, marginTop: 4 }} />
          {data.companyAccess?.accessTotal}
        </Styled.UsersDataTotals>
      </CardUsersData>

      <CardUsersData>
        <Styled.UsersDataTitle>Top empresa / pedidos</Styled.UsersDataTitle>
        <Styled.UsersDataCount style={{ fontSize: 28 }}>
          {data.company?.name ?? ''}
        </Styled.UsersDataCount>
        <Styled.UsersDataDescription>
          Em andamento: {data.company?.ongoingProjects ?? 0}
        </Styled.UsersDataDescription>
        <Styled.UsersDataDescription>
          Concluídos: {data.company?.completedProjects ?? 0}
        </Styled.UsersDataDescription>

        <Styled.UsersDataTotals>
          Total de pedidos <ArrowLeft width={18} height={18} style={{ margin: '4px 8px 0' }} />{' '}
          {data.company?.projectTotal}
        </Styled.UsersDataTotals>
      </CardUsersData>

      <CardUsersData>
        <Styled.UsersDataTitle>Usuários</Styled.UsersDataTitle>
        <Styled.UsersDataCount>
          {data.user?.percentage ?? '0%'} <TableTag width={40} height={40} />
        </Styled.UsersDataCount>
        <Styled.UsersDataDescription>
          Aumento em relação
          <br />
          ao mês anterior
        </Styled.UsersDataDescription>

        <Styled.UsersDataTotals>
          Usuários ativos <ArrowLeft width={18} height={18} style={{ margin: '4px 8px 0' }} />{' '}
          {data.user?.activeTotal ?? '0000'}
        </Styled.UsersDataTotals>
      </CardUsersData>
    </Styled.Container>
  );
}
