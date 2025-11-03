'use client';

import { parseDate } from '@/utils';
import { capitalize } from '@mui/material';
import { useState } from 'react';

type IUseCalendarProps = {
  value: string;
  onSubmit?: () => void;
  onCancel?: () => void;
  onChange: (value: string) => void;
};
export const useCalendar = (props: IUseCalendarProps) => {
  const [date, setDate] = useState<Date>(props.value && parseDate(props.value));

  const formatMonthYear = (locale: string | undefined, date: Date) => {
    return capitalize(
      date.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long'
      })
    );
  };

  const onChange = (value: Date) => {
    setDate(value);
  };

  const handleSubmit = () => {
    props.onChange(date.toISOString().split('T')[0]);
    props.onSubmit && props.onSubmit();
  };

  const handleCancel = () => {
    setDate(null);
    props.onChange(null);
    props.onCancel && props.onCancel();
  };

  return { onChange, formatMonthYear, date, handleSubmit, handleCancel };
};
