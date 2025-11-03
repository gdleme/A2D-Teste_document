'use client';
import { useRef } from 'react';

import {
  Button,
  ButtonIcon,
  Calendar,
  InputField,
  RadioButton,
  RenderConditional
} from '@/components';
import { TextFieldFilter } from '@/components/Inputs/TextFieldFilter';
import { Box, Stack } from '@mui/material';
import { Controller } from 'react-hook-form';
import { PriceContainer } from '../components';
import * as S from './styles';
import { useNewListPrice } from './useNewListPrice';

export function NewListPriceClient() {
  const state = useNewListPrice();
  const ref = useRef<HTMLInputElement>();

  return (
    <PriceContainer breadCrumbs={state.breadCrumbs}>
      <S.Container>
        <Stack direction="row" spacing="10rem">
          <Stack direction="row" spacing="2rem" alignItems="center">
            <S.CheckboxItem onClick={() => state.setCheckout('A2')}>
              <RadioButton color="--primary" value={state.checkout === 'A2'} />
              <S.CheckboxItemTitle>A2 Digital</S.CheckboxItemTitle>
            </S.CheckboxItem>
            <S.CheckboxItem onClick={() => state.setCheckout('Customer')}>
              <RadioButton color="--primary" value={state.checkout === 'Customer'} />
              <S.CheckboxItemTitle>Tabela de Cliente</S.CheckboxItemTitle>
            </S.CheckboxItem>
          </Stack>

          <TextFieldFilter
            label="Cliente"
            sx={{ width: '25%' }}
            controlName="company"
            control={state.form.control}
            disabled={state.checkout !== 'Customer'}
            placeholder="Indique o cliente NetOffice"
            options={state.companies}
          />
        </Stack>

        <Box mt="1.4rem">
          <ButtonIcon
            icon="upload"
            onClick={() => ref.current.click()}
            titleStyle={{ fontSize: '1.4rem' }}
            style={{ width: 'auto', padding: '0 2.4rem' }}
          >
            Upload de planilha de preços
          </ButtonIcon>
          <S.UploadInput ref={ref} type="file" onChange={(e) => state.setFile(e.target.files)} />
        </Box>

        <S.Stack>
          <S.ContainerFormCalendar>
            <InputField
              type="date"
              icon="calendar"
              showIcon={true}
              style={{ width: '25vw' }}
              label="Data de Publicação"
              control={state.form.control}
              controlName="publicationDate"
              onReset={() => state.setDisplayPublicationDateCalendar(true)}
            />
            <RenderConditional conditional={state.displayPublicationDateCalendar}>
              <Controller
                name="publicationDate"
                control={state.form.control}
                render={({ field }) => (
                  <Calendar
                    value={field.value}
                    onChange={field.onChange}
                    style={{ width: '25vw' }}
                    onCancel={() => state.setDisplayPublicationDateCalendar(false)}
                    onSubmit={() => state.setDisplayPublicationDateCalendar(false)}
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
              label="Data de Expiração"
              style={{ width: '38rem' }}
              control={state.form.control}
              controlName="expirationDate"
              onReset={() => state.setDisplayExpirationDateCalendar(true)}
            />
            <RenderConditional conditional={state.displayExpirationDateCalendar}>
              <Controller
                name="expirationDate"
                control={state.form.control}
                render={({ field }) => (
                  <Calendar
                    value={field.value}
                    onChange={field.onChange}
                    style={{ width: '38rem' }}
                    focus={state.displayExpirationDateCalendar}
                    onCancel={() => state.setDisplayExpirationDateCalendar(false)}
                    onSubmit={() => state.setDisplayExpirationDateCalendar(false)}
                  />
                )}
              />
            </RenderConditional>
          </S.ContainerFormCalendar>
        </S.Stack>
        <Button
          style={{ width: 190 }}
          disabled={!state.disabled}
          loading={state.isLoading}
          titleStyle={{ fontSize: '1.4rem' }}
          onClick={state.isLoading ? () => {} : state.handleSubmit}
        >
          Salvar lista de preço
        </Button>
      </S.Container>
    </PriceContainer>
  );
}
