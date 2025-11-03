import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import * as Styled from './styles';
import { useAccessReportsGrafic } from './useAccessReportsGrafic';

import { RenderConditional } from '@/components';
import { ArrowDownIcon, ArrowUpIcon } from '@/components/Icon/Icons';

interface Option {
  type: 'month' | 'day';
  year: {
    id: string | number;
    startAt: string;
    endAt: string;
  };
  month: {
    id: string;
    startAt: string;
    endAt: string;
  };
}
interface AccessReportsGraficProps {
  title: string;
  filters: Option;
  style?: React.CSSProperties;
  onChange?: (value: Option) => void;
  data: { name?: string; year?: string | number; uv?: number; count?: number; period?: string }[];
}
export function AccessReportsGrafic({
  data,
  onChange,
  style,
  filters,
  title
}: AccessReportsGraficProps) {
  const { years, months, setShowYear, showYear, ...state } = useAccessReportsGrafic();

  return (
    <Styled.Container style={style}>
      <Styled.Header>
        <Styled.Title>{title}</Styled.Title>

        <div style={{ display: 'flex', gap: 16 }}>
          <Styled.ContainerFilter
            ref={state.yearRef}
            onClick={() => setShowYear(!showYear)}
            $show={showYear}
          >
            <Styled.FilterTitle>
              <span>Anual</span> {filters?.year?.id}
              {!showYear ? (
                <ArrowDownIcon style={{ marginRight: -10 }} />
              ) : (
                <Styled.ArrowIcon $show={showYear}>
                  <ArrowUpIcon style={{ marginRight: -10 }} />
                </Styled.ArrowIcon>
              )}
            </Styled.FilterTitle>
            <RenderConditional conditional={showYear}>
              <Styled.FilterModal $show={showYear}>
                {years.map((year) => (
                  <Styled.ModalItem
                    key={year.id}
                    onClick={() =>
                      onChange({ ...filters, year, type: filters?.type ? filters.type : 'month' })
                    }
                  >
                    {year.id}
                  </Styled.ModalItem>
                ))}
              </Styled.FilterModal>
            </RenderConditional>
          </Styled.ContainerFilter>

          <Styled.ContainerFilter
            ref={state.monthRef}
            $show={state.showMouth}
            onClick={() => filters?.year?.id && state.setShowMonth(!state.showMouth)}
          >
            <Styled.FilterTitle>
              <span>Mensal</span> {filters?.month?.id}
              {!state.showMouth ? (
                <ArrowDownIcon style={{ marginRight: -10 }} />
              ) : (
                <Styled.ArrowIcon $show={state.showMouth}>
                  <ArrowUpIcon style={{ marginRight: -10 }} />
                </Styled.ArrowIcon>
              )}
            </Styled.FilterTitle>
            <RenderConditional conditional={state.showMouth}>
              <Styled.FilterModal $show={state.showMouth}>
                {months.map((month) => (
                  <Styled.ModalItem
                    key={month.id}
                    onClick={() => onChange({ ...filters, month, type: 'day' })}
                  >
                    {month.id}
                  </Styled.ModalItem>
                ))}
              </Styled.FilterModal>
            </RenderConditional>
          </Styled.ContainerFilter>
        </div>
      </Styled.Header>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart width={500} height={500} data={data}>
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(37, 205, 37, 0.40)" />
              <stop offset="99.59%" stopColor="rgba(37, 205, 37, 0.00)" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="period" />
          <YAxis ticks={[0, 50, 100, 150, 200, 250, 300]} />
          <Tooltip />
          <Area type="monotone" dataKey="count" stroke="#25CD25" fill="url(#colorGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </Styled.Container>
  );
}
