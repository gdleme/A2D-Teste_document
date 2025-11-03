import moment from 'moment';

import * as Styled from './styles';

import { useAccessReportsChart } from '@/hooks/useAccessReports';

import 'moment/locale/pt';

export const month = {
  January: 'Janeiro',
  February: 'Fevereiro',
  March: 'Março',
  April: 'Abril',
  May: 'Maio',
  June: 'Junho',
  July: 'Julho',
  August: 'Agosto',
  September: 'Setembro',
  October: 'Outubro',
  November: 'Novembro',
  December: 'Dezembro'
};

export function AccessReportsDataGraficData() {
  const { data: access } = useAccessReportsChart({ event: 'LOGIN' });
  const { data: order } = useAccessReportsChart({ event: 'PROJECT_VIEW' });

  return (
    <Styled.Container>
      <Styled.GroupCard>
        <Styled.Card>
          <Styled.Title>Top mês</Styled.Title>
          <div>
            <Styled.SubTitle style={{ color: '#734A00' }}>
              {month[access.month?.month?.trim()] ?? ''}
            </Styled.SubTitle>
            <Styled.Values>{access.month?.count ?? '0000'} acessos</Styled.Values>
          </div>
        </Styled.Card>

        <Styled.Card>
          <Styled.Title>Top dia</Styled.Title>
          <div>
            <Styled.SubTitle>{moment(access.day?.date).format('DD/MM/YYYY')}</Styled.SubTitle>
            <Styled.Values style={{ color: '#454545' }}>
              {access.day?.count ?? '0000'} acessos
            </Styled.Values>
          </div>
        </Styled.Card>
      </Styled.GroupCard>

      <Styled.GroupCard>
        <Styled.Card>
          <Styled.Title>Top mês</Styled.Title>
          <div>
            <Styled.SubOrder style={{ color: '#734A00', fontSize: 18 }}>
              {order.month?.project_name ?? ''}
            </Styled.SubOrder>
            <Styled.OrderValues style={{ color: '#FFA500' }}>
              {moment(order.month?.date).format('DD/MM/YYYY')}
            </Styled.OrderValues>
          </div>
        </Styled.Card>

        <Styled.Card>
          <Styled.Title>Top ano</Styled.Title>
          <div>
            <Styled.SubOrder style={{ color: '#734A00', fontSize: 18 }}>
              {order.day?.project_name}
            </Styled.SubOrder>
            <Styled.OrderValues style={{ color: '#454545' }}>
              {moment(order.day?.date).format('DD/MM/YYYY')}
            </Styled.OrderValues>
          </div>
        </Styled.Card>
      </Styled.GroupCard>
    </Styled.Container>
  );
}
