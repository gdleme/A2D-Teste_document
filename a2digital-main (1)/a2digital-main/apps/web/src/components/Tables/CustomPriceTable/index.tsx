'use client';

import { Icon } from '@/components/Icon';
import type { IListPriceTablesMeta, PriceTableRow } from '@/schemas/PriceTable';
import { Stack, type SxProps, type Theme } from '@mui/material';
import type {
  GridCallbackDetails,
  GridColDef,
  GridEditCellProps,
  GridRowClassNameParams,
  GridRowHeightParams,
  GridRowHeightReturnValue,
  GridRowSelectionModel,
  GridValidRowModel
} from '@mui/x-data-grid';
import React, { type Dispatch, type SetStateAction, useEffect, useState } from 'react';
import * as S from '../CustomUsersTable/styles';
import { ButtonPagination, Container, ContainerPagination, PaginationTitle } from './styles';

interface CustomPriceTableProps {
  pageSize?: number;
  meta?: IListPriceTablesMeta;
  height?: number;
  style?: SxProps<Theme>;
  rows: GridValidRowModel[];
  checkboxSelection?: boolean;
  disableSelectionOnClick?: boolean;
  columns: GridColDef<GridValidRowModel>[];
  getRowHeight?: (params: GridRowHeightParams) => GridRowHeightReturnValue;
  setPagination?: Dispatch<SetStateAction<number>>;
  onEditCellChange?: (
    params: GridEditCellProps<PriceTableRow>,
    event: React.SyntheticEvent
  ) => void;
  onProcessRowUpdateError?: (error: any) => void;
  handleSelectionChange?: (
    rowSelectionModel: GridRowSelectionModel,
    details: GridCallbackDetails<any>
  ) => void;
  processRowUpdate?: (
    newRow: GridValidRowModel,
    oldRow: GridValidRowModel
  ) => GridValidRowModel | Promise<GridValidRowModel>;
}
export function CustomPriceTable(props: CustomPriceTableProps) {
  const [page, setPage] = useState(props.meta?.current_page || 1);
  const {
    columns = [],
    rows = [],
    checkboxSelection = false,
    disableSelectionOnClick = false,
    height = 50
  } = props;

  const getRowClassName = (params: GridRowClassNameParams<GridValidRowModel>) => {
    return params.indexRelativeToCurrentPage % 2 === 0 ? 'background-one' : 'background-two';
  };
  const handleDoubleCellClick = React.useCallback((_: any, event: any) => {
    event.defaultMuiPrevented = true;
  }, []);

  useEffect(() => {
    if (props.setPagination) {
      props.setPagination(page);
    }
  }, [page]);

  return (
    <Container>
      <S.Table
        rows={rows}
        editMode="row"
        columns={columns}
        rowHeight={height}
        disableColumnMenu={true}
        getRowHeight={props.getRowHeight}
        getRowClassName={getRowClassName}
        checkboxSelection={checkboxSelection}
        onCellDoubleClick={handleDoubleCellClick}
        processRowUpdate={props.processRowUpdate}
        disableRowSelectionOnClick={disableSelectionOnClick}
        paginationModel={{ page: 0, pageSize: props.pageSize }}
        onRowSelectionModelChange={props.handleSelectionChange}
        onProcessRowUpdateError={props.onProcessRowUpdateError}
        sx={{ widht: '100%', ...props.style, height: props.rows.length === 0 && '15rem' }}
        slots={{
          noRowsOverlay: () => (
            <Stack height="100%" alignItems="center" justifyContent="center">
              Nenhum item encontado
            </Stack>
          ),
          columnSortedAscendingIcon: () => (
            <Icon name="sort" color="--grey-200" width={24} height={24} />
          ),
          columnSortedDescendingIcon: () => (
            <Icon name="sort" color="--grey-200" width={24} height={24} />
          )
        }}
      />

      <ContainerPagination>
        {!!props.meta?.prev_page && (
          <ButtonPagination
            onClick={() => setPage(props.meta.prev_page)}
            disabled={!props.meta.prev_page}
          >
            <Icon name="arrow-left" width={32} height={32} />
            Anterior
          </ButtonPagination>
        )}

        {!!props.setPagination && <PaginationTitle>{page}</PaginationTitle>}

        {!!props.meta?.next_page && (
          <ButtonPagination
            disabled={!props.meta.next_page}
            onClick={() => setPage(props.meta.next_page)}
          >
            Próximo
            <Icon name="arrow-right" width={32} height={32} />
          </ButtonPagination>
        )}
      </ContainerPagination>
    </Container>
  );
}
