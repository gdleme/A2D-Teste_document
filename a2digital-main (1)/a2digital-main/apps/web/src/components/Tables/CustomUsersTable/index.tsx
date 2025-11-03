'use client';

import { Stack } from '@mui/material';
import type {
  GridCallbackDetails,
  GridColDef,
  GridRowClassNameParams,
  GridRowSelectionModel,
  GridValidRowModel
} from '@mui/x-data-grid';
import { useEffect, useState } from 'react';

import {
  ButtonPagination,
  Container,
  ContainerButtonAllItems,
  ContainerPagination,
  PaginationTitle,
  Table
} from './styles';

import { ButtonText } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';

export interface CustomUsersTableProps {
  readonly showModal?: boolean;
  readonly rows: GridValidRowModel[];
  readonly checkboxSelection?: boolean;
  readonly disableSelectionOnClick?: boolean;
  readonly columns: GridColDef<GridValidRowModel>[];
  handleSelectionChange?: (
    rowSelectionModel: GridRowSelectionModel,
    details: GridCallbackDetails<any>
  ) => void;
}

const noRowsOverlay = () => (
  <Stack height="100%" alignItems="center" justifyContent="center">
    Nenhum item encontrado
  </Stack>
);
const columnSortedAscendingIcon = () => (
  <Icon name="sort" color="--grey-200" width={24} height={24} />
);
const columnSortedDescendingIcon = () => (
  <Icon name="sort" color="--grey-200" width={24} height={24} />
);

export function CustomUsersTable(props: CustomUsersTableProps) {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const getRowClassName = (params: GridRowClassNameParams<GridValidRowModel>) => {
    return params.indexRelativeToCurrentPage % 2 === 0 ? 'background-one' : 'background-two';
  };

  const getCanPreviousPage = () => page === 1;
  const getCanNextPage = () => size * page > props.rows?.length;

  useEffect(() => {
    if (props.showModal) {
      setSize(3);
    }
  }, [props.showModal]);

  const handleShowAllItems = () => {
    setPage(1);
    setSize((prev) => (prev <= 10 ? props.rows.length : 10));
  };

  return (
    <Container>
      <Table
        autoHeight={true}
        rowHeight={50}
        disableColumnMenu={true}
        rows={props.rows ?? []}
        columns={props.columns}
        getRowClassName={getRowClassName}
        sx={{ width: '100%' }}
        checkboxSelection={props.checkboxSelection}
        paginationModel={{ page: page - 1, pageSize: size }}
        onRowSelectionModelChange={props.handleSelectionChange}
        disableRowSelectionOnClick={props.disableSelectionOnClick}
        slots={{
          noRowsOverlay,
          columnSortedAscendingIcon,
          columnSortedDescendingIcon
        }}
      />

      <RenderConditional conditional={props.rows.length > 10}>
        <ContainerPagination>
          <ContainerButtonAllItems>
            <ButtonText
              onClick={handleShowAllItems}
              style={{ marginTop: '0.7rem', height: '4rem' }}
              icon={size === 10 ? 'arrow-forward' : 'back-arrow'}
            >
              {size === 10 ? 'Ver todos' : 'Voltar para paginação'}
            </ButtonText>
          </ContainerButtonAllItems>

          <RenderConditional conditional={size === 10}>
            <RenderConditional conditional={page !== 1}>
              <ButtonPagination onClick={() => setPage(page - 1)} disabled={getCanPreviousPage()}>
                <Icon name="arrow-left" width={24} height={24} />
                Anterior
              </ButtonPagination>
            </RenderConditional>

            <PaginationTitle>{page}</PaginationTitle>

            <ButtonPagination disabled={getCanNextPage()} onClick={() => setPage(page + 1)}>
              Próxima
              <Icon name="arrow-right" width={24} height={24} />
            </ButtonPagination>
          </RenderConditional>

          <RenderConditional conditional={size > 10}>
            <div style={{ height: 30 }} />
          </RenderConditional>
        </ContainerPagination>
      </RenderConditional>
    </Container>
  );
}
