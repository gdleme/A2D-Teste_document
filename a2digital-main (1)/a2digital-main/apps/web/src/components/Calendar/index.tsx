import type React from 'react';
import ReactCalendar from 'react-calendar';
import { Icon } from '../Icon';
import { useCalendar } from './useCalendar';

import 'react-calendar/dist/Calendar.css';
import * as S from './styles';

interface CalendarProps {
  value: string;
  size?: string;
  focus?: boolean;
  onSubmit?: () => void;
  onCancel?: () => void;
  background?: string;
  style?: React.CSSProperties;
  onChange: (value: string) => void;
}
export function Calendar(props: CalendarProps) {
  const state = useCalendar({ ...props });

  return (
    <S.Container style={props.style} size={props.size} background={props.background}>
      <ReactCalendar
        locale="pt-BR"
        value={state.date}
        onChange={state.onChange}
        formatMonthYear={state.formatMonthYear}
        prevLabel={<Icon name="arrow-left" width={18} height={18} />}
        nextLabel={<Icon name="arrow-right" width={18} height={18} />}
        prev2Label={<Icon name="arrow-left" width={24} height={24} />}
        next2Label={<Icon name="arrow-right" width={24} height={24} />}
        formatShortWeekday={(locale, date) =>
          date.toLocaleDateString(locale, { weekday: 'narrow' })
        }
      />
      <S.ButtonGroup>
        <S.Button onClick={state.handleCancel}>Cancelar</S.Button>

        <S.Button onClick={state.handleSubmit}>Ok</S.Button>
      </S.ButtonGroup>
    </S.Container>
  );
}
