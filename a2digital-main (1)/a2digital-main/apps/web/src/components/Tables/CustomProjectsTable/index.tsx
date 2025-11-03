import { Stack } from '@mui/material';
import type { GridColDef, GridRowClassNameParams, GridValidRowModel } from '@mui/x-data-grid';
import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';

import { Icon } from '@/components/Icon';
import type { IListProjectsMeta } from '@/schemas/Project';

import {
  ButtonPagination,
  Container,
  ContainerPagination,
  PaginationTitle,
  Table,
  TextPagination
} from './styles';

export interface CustomProjectsTableProps {
  readonly rows: GridValidRowModel[];
  readonly style?: React.CSSProperties;
  readonly columns: GridColDef<GridValidRowModel>[];
  readonly meta: IListProjectsMeta;
  readonly loading?: boolean;
  readonly setPagination: Dispatch<SetStateAction<number>>;
}

const columnSortedAscendingIcon = () => (
  <Icon name="sort" color="--grey-200" width={24} height={24} />
);
const columnSortedDescendingIcon = () => (
  <Icon name="sort" color="--grey-200" width={24} height={24} />
);
const noRowsOverlay = () => (
  <Stack height="100%" alignItems="center" justifyContent="center">
    Nenhum projeto encontrado
  </Stack>
);

export function CustomProjectsTable(props: CustomProjectsTableProps) {
  const [page, setPage] = useState(props.meta?.current_page || 1);
  const getRowClassName = (params: GridRowClassNameParams<GridValidRowModel>) => {
    return params.indexRelativeToCurrentPage % 2 === 0 ? 'background-one' : 'background-two';
  };

  useEffect(() => {
    props.setPagination(page);
  }, [page]);

  return (
    <Container>
      <Table
        sx={props.style}
        disableColumnMenu={true}
        rows={props?.rows ?? []}
        columns={props.columns}
        autoHeight={true}
        disableRowSelectionOnClick={true}
        getRowClassName={getRowClassName}
        loading={props.loading}
        paginationModel={{ page: page - 1, pageSize: 10 }}
        slots={{
          columnSortedAscendingIcon,
          columnSortedDescendingIcon,
          noRowsOverlay
        }}
      />

      <ContainerPagination>
        {!!props.meta?.prev_page && (
          <>
            {props.meta?.prev_page !== 1 && (
              <>
                <ButtonPagination
                  onClick={() => setPage(page - page + 1)}
                  disabled={!(page - page + 1)}
                >
                  {page - page + 1 + ', '}
                </ButtonPagination>
                <TextPagination>...,</TextPagination>
              </>
            )}
            <ButtonPagination
              onClick={() => setPage(props.meta?.prev_page)}
              disabled={!props.meta?.prev_page}
            >
              {page - 1}
            </ButtonPagination>
            <ButtonPagination
              onClick={() => setPage(props.meta?.prev_page)}
              disabled={!props.meta?.prev_page}
            >
              <Icon name="arrow-left" width={32} height={32} />
              Anterior
            </ButtonPagination>
          </>
        )}

        <PaginationTitle>{page}</PaginationTitle>

        {!!props.meta?.next_page && (
          <>
            <ButtonPagination
              disabled={!props.meta?.next_page}
              onClick={() => setPage(props.meta?.next_page)}
            >
              Próximo
              <Icon name="arrow-right" width={32} height={32} />
            </ButtonPagination>
            {props.meta?.next_page !== props.meta?.total_pages && (
              <>
                <ButtonPagination onClick={() => setPage(props.meta?.next_page)}>
                  {page + 1 + ', '}
                </ButtonPagination>
                <TextPagination>...,</TextPagination>
              </>
            )}
            <ButtonPagination onClick={() => setPage(props.meta?.total_pages)}>
              {props.meta?.total_pages}
            </ButtonPagination>
          </>
        )}
      </ContainerPagination>
    </Container>
  );
}
