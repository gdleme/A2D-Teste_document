import { DatePicker, LocalizationProvider, type PickersActionBarProps } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ptBR from 'date-fns/locale/pt-BR';
import { useState } from 'react';
import './datepicker-styles.css';
import * as Styled from './styles';

interface Props {
  label?: string;
  value: Date | null;
  disabled?: boolean;
  onChange: (value: Date) => void;
  onChangeOpen?: (value?: boolean) => void;
}
export function DatePickerField({ onChange, value, onChangeOpen, label, disabled }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenCalendar = (value: boolean) => {
    setIsOpen(value);
    onChangeOpen && onChangeOpen(value);
  };

  return (
    <Styled.Container>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
        <DatePicker
          open={isOpen}
          value={value}
          label={label}
          disabled={disabled}
          closeOnSelect={false}
          onChange={(value) => onChange(value)}
          onOpen={() => handleOpenCalendar(true)}
          onClose={() => handleOpenCalendar(false)}
          slots={{
            actionBar: (props: PickersActionBarProps) => {
              const { onAccept, onClear, onCancel } = props;

              return (
                <Styled.Footer>
                  <Styled.FooterButton style={{ marginLeft: 30 }} onClick={onClear}>
                    Limpar
                  </Styled.FooterButton>
                  <Styled.Stack>
                    <Styled.FooterButton onClick={onCancel}>Cancelar</Styled.FooterButton>
                    <Styled.FooterButton style={{ marginRight: 30 }} onClick={onAccept}>
                      Ok
                    </Styled.FooterButton>
                  </Styled.Stack>
                </Styled.Footer>
              );
            }
          }}
        />
      </LocalizationProvider>
    </Styled.Container>
  );
}
