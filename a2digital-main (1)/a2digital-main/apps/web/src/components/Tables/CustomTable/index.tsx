/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';

import { TableBody } from './TableBody';

import { ButtonText } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import { TableHead, type TableHeadColumns } from './TableHead';
import * as S from './styles';
import { useSortableTable } from './useSortableTable';

interface CustomTableProps {
  checkbox?: boolean;
  isLoading?: boolean;
  rows: { id: string }[];
  columns: TableHeadColumns[];
  cleanSelectedItems?: boolean;
  onSelectedItem?: (value: { id: string }) => void;
  onSelectedItems?: (value: { id: string }[]) => void;
}

export function CustomTable(props: CustomTableProps) {
  const { columns = [], rows = [], checkbox = false } = props;
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isAllSelectedItems, setIsAllSelectedItems] = useState<{ id: string }[]>([]);

  const isItemsPerPage = itemsPerPage === 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const totalPages = Math.ceil(rows.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const prevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const allPage = () => {
    setCurrentPage(1);
    setItemsPerPage(isItemsPerPage ? rows.length : 10);
  };

  const { tableData, handleSorting } = useSortableTable(rows);

  const currentItems = tableData.slice(startIndex, endIndex) as [];

  useEffect(() => {
    if (isAllSelected) {
      setIsAllSelectedItems(currentItems);
    } else {
      setIsAllSelectedItems([]);
    }
  }, [isAllSelected]);

  useEffect(() => {
    if (isAllSelectedItems.length) {
      props.onSelectedItems && props.onSelectedItems(isAllSelectedItems);
    } else {
      props.onSelectedItems && props.onSelectedItems([]);
    }
  }, [isAllSelectedItems]);

  useEffect(() => {
    if (props!.cleanSelectedItems) {
      setIsAllSelectedItems([]);
    }
  }, [props.cleanSelectedItems]);

  return (
    <S.Container>
      <S.ContainerTable>
        <TableHead
          handleSorting={handleSorting as any}
          columns={columns}
          checkbox={checkbox}
          isAllSelected={isAllSelected}
          setIsAllSelected={setIsAllSelected}
        />
        <TableBody
          columns={columns}
          checkbox={checkbox}
          tableData={currentItems as any}
          isLoading={props.isLoading}
          isAllSelectedItems={isAllSelectedItems}
          setIsAllSelectedItems={setIsAllSelectedItems}
        />
      </S.ContainerTable>

      <RenderConditional conditional={props.rows.length > 10}>
        <S.ContainerPagination>
          <RenderConditional conditional={rows.length > 10}>
            <S.ContainerButtonAll>
              <ButtonText
                onClick={allPage}
                style={{ marginTop: '0.7rem', height: '4rem' }}
                icon={isItemsPerPage ? 'arrow-forward' : 'back-arrow'}
              >
                {isItemsPerPage ? ' Ver todos' : 'Voltar para paginação'}
              </ButtonText>
            </S.ContainerButtonAll>
          </RenderConditional>

          <RenderConditional conditional={isItemsPerPage}>
            <RenderConditional conditional={currentPage !== 1}>
              <S.ButtonPagination onClick={prevPage}>
                <Icon name="arrow-left" width={24} height={24} />
                Anterior
              </S.ButtonPagination>
            </RenderConditional>

            <S.PaginationTitle>{currentPage}</S.PaginationTitle>

            <RenderConditional conditional={totalPages !== currentPage}>
              <S.ButtonPagination onClick={nextPage}>
                Próxima
                <Icon name="arrow-right" width={24} height={24} />
              </S.ButtonPagination>
            </RenderConditional>
          </RenderConditional>
        </S.ContainerPagination>
      </RenderConditional>
    </S.Container>
  );
}
