import React from 'react';

import { Calendar, InputField, RenderConditional } from '@/components';
import { type Control, Controller, type FieldValues } from 'react-hook-form';

import * as S from './styles';

interface BannerSelectDateProps {
  loading: boolean;
  publicationDateError: string;
  expirationDateError: string;
  control: Control<FieldValues>;
}
export function BannerSelectDate(props: BannerSelectDateProps) {
  const [displayExpirationDateCalendar, setDisplayExpirationDateCalendar] = React.useState(false);
  const [displayPublicationDateCalendar, setDisplayPublicationDateCalendar] = React.useState(false);

  return (
    <S.Container>
      <S.ContainerFormCalendar>
        <InputField
          type="date"
          icon="calendar"
          showIcon={true}
          disabled={props.loading}
          control={props.control}
          label="Data de Publicação"
          controlName="publicationDate"
          style={{ width: '35rem' }}
          error={props.publicationDateError}
          onReset={() => !props.loading && setDisplayPublicationDateCalendar(true)}
        />
        <RenderConditional conditional={displayPublicationDateCalendar}>
          <Controller
            name="publicationDate"
            control={props.control}
            render={({ field }) => (
              <Calendar
                value={field.value}
                onChange={field.onChange}
                style={{ width: '35rem' }}
                onCancel={() => setDisplayPublicationDateCalendar(false)}
                onSubmit={() => setDisplayPublicationDateCalendar(false)}
              />
            )}
          />
        </RenderConditional>
      </S.ContainerFormCalendar>
      <S.ContainerFormCalendar>
        <InputField
          type="date"
          showIcon={true}
          icon="calendar"
          disabled={props.loading}
          control={props.control}
          label="Data de Expiração"
          style={{ width: '35rem' }}
          controlName="expirationDate"
          error={props.expirationDateError}
          onReset={() => !props.loading && setDisplayExpirationDateCalendar(true)}
        />
        <RenderConditional conditional={displayExpirationDateCalendar}>
          <Controller
            name="expirationDate"
            control={props.control}
            render={({ field }) => (
              <Calendar
                value={field.value}
                onChange={field.onChange}
                style={{ width: '35rem' }}
                focus={displayExpirationDateCalendar}
                onCancel={() => setDisplayExpirationDateCalendar(false)}
                onSubmit={() => setDisplayExpirationDateCalendar(false)}
              />
            )}
          />
        </RenderConditional>
      </S.ContainerFormCalendar>
    </S.Container>
  );
}
