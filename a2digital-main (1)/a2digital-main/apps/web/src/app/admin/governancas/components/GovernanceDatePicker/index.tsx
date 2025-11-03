import { DatePickerField } from '@/components/Inputs/DatePickerField';
import type React from 'react';
import * as Styled from './styles';

interface GovernanceDatePickerProps {
  value: Date;
  label: string;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
  onChange: (value: Date) => void;
}
export function GovernanceDatePicker({
  onChange,
  value,
  label,
  className,
  style,
  disabled
}: GovernanceDatePickerProps) {
  return (
    <Styled.Container className={className} style={style}>
      <DatePickerField label={label} value={value} onChange={onChange} disabled={disabled} />
    </Styled.Container>
  );
}
