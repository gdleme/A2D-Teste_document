'use client';

import { ResponsiveTable } from '@/components/Tables/ResponsiveTable';
import { Sidebar } from '@/components/side-bar';
import { Box, Popper, Stack } from '@mui/material';

import { FilterIcon, NewIcon } from '@/components/Icon/Icons';
import { Autocomplete } from '@/components/Inputs/Autocomplete';
import { DatePickerField } from '@/components/Inputs/DatePickerField';
import type { IListPriceTables } from '@/schemas/PriceTable';
import '@/styles/layout.css';
import { ConfirmOrderModal } from '@/components/Modals/ConfirmOrderModal';
import * as Styled from './styles';
import { useListPrices } from './useListPrices';

interface ListPricesClientProps {
  priceTables: IListPriceTables;
}

export function ListPricesClient({ priceTables }: ListPricesClientProps) {
  const state = useListPrices(priceTables);

  return (
    <Styled.Container>
      <Sidebar />
      <Styled.Content>
        <Styled.Card>
          <Stack spacing={1}>
            <Styled.Title>Listas de serviços e valores</Styled.Title>
            <Styled.Description>
              As listas possuem data de validade e podem ser destinadas a clientes específicos ou
              padrão para todos os clientes A2.
            </Styled.Description>
          </Stack>
          <Styled.ContainerTitle>XXX Lista(s) Contratada(s) Ativa(s)</Styled.ContainerTitle>
        </Styled.Card>

        <Styled.Card>
          <Styled.CardHeader direction="row" spacing={2} mb={2}>
            <Box flex={1} />
            <Styled.ButtonDateFilter onClick={state.handleDateButtonClick}>
              <FilterIcon style={{ marginRight: 8 }} />
              Datas
            </Styled.ButtonDateFilter>

            <Popper id={state.id} open={state.open} ref={state.popperRef} anchorEl={state.anchorEl}>
              <Box
                display="flex"
                flexDirection="row"
                p={2}
                gap={3}
                bgcolor="white"
                boxShadow={3}
                borderRadius={1}
              >
                <DatePickerField
                  value={state.startDate}
                  onChange={(value) => state.setStartDate(value)}
                  onChangeOpen={(value) => state.setCalendarIsOpen(value)}
                />
                <DatePickerField
                  value={state.endDate}
                  onChange={(value) => state.setEndDate(value)}
                  onChangeOpen={(value) => state.setCalendarIsOpen(value)}
                />
              </Box>
            </Popper>

            <Box id="new-select-field" sx={{ width: 300 }}>
              <Autocomplete
                placeholder="Clientes"
                options={state.companies}
                onChange={(value) => state.setCompanyName(value?.name)}
              />
            </Box>

            <Styled.ButtonAdd onClick={state.handleCreateListPrice}>
              <NewIcon />
              Nova Lista
            </Styled.ButtonAdd>
          </Styled.CardHeader>

          <ResponsiveTable
            columns={state.columns as never}
            rows={state.priceTables}
            isLoading={state.isLoading}
          />
        </Styled.Card>
      </Styled.Content>
      <ConfirmOrderModal
        type="send"
        open={state.showConfirmDeleteModal}
        title="Confirma a deleção?"
        onBack={state.handleShowBackConfirmDelete}
        onCancel={state.handleShowCloseConfirmDelete}
        onSubmit={state.handleShowSubmitConfirmDelete}
        description="As tabelas selecionadas serão excluídas."
      />
    </Styled.Container>
  );
}
