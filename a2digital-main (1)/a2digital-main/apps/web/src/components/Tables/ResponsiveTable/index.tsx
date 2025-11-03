import type React from 'react';
import { useEffect, useState } from 'react';

import { TableBody } from './TableBody';
import { type ResponsiveTableColumnsProps, TableHead } from './TableHead';
import * as Styled from './styles';

import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';

interface ResponsiveTableProps<T> {
  rows: T[];
  isLoading?: boolean;
  searchTerm?: string;
  numberOfRows?: number;
  onSelectionValue?: string[];
  checkBoxStyle?: React.CSSProperties;
  actionsStyles?: React.CSSProperties;
  onSelectionRow?: (rowId: string) => void;
  columns: ResponsiveTableColumnsProps<T>[];
  onSelectionChange?: (selectedIds: string[]) => void;
}
export function ResponsiveTable<T>(props: ResponsiveTableProps<T>) {
  const { rows = [], isLoading, columns = [], searchTerm = '', numberOfRows = 15 } = props;

  const [showAll, setShowAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [tableData, setTableData] = useState<T[]>(() => rows);
  const [filteredData, setFilteredData] = useState<T[]>(rows);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [modalPosition, setModalPosition] = useState<{ top: number; left: number } | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: string } | null>(null);

  const handleAllPages = () => {
    setCurrentPage(1);

    setShowAll((prev) => !prev);
  };

  const getNestedValue = (obj: unknown, path: string) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  useEffect(() => {
    setTableData(rows);

    if (props.onSelectionValue?.length === 0) {
      setSelectedRows(new Set());
    }

    if (searchTerm) {
      const filtered = rows.filter((row) => {
        return columns.some((column) => {
          if (column.filter) {
            const value = String(getNestedValue(row, column.key) || '').toLowerCase();

            return value.includes(searchTerm.toLowerCase());
          }

          return false;
        });
      });
      setCurrentPage(1);

      setFilteredData(filtered);
    }
  }, [searchTerm, rows, columns, props.onSelectionValue]);

  const handleSort = (key: string) => {
    let direction = 'ascending';

    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }

    const sortedArray = searchTerm.length
      ? [...filteredData]
      : [...rows].sort((a, b) => {
          const aValue = getNestedValue(a, key);
          const bValue = getNestedValue(b, key);

          if (aValue < bValue) {
            return direction === 'ascending' ? -1 : 1;
          }

          if (aValue > bValue) {
            return direction === 'ascending' ? 1 : -1;
          }

          return 0;
        });

    setTableData(sortedArray);

    setSortConfig({ key, direction });
  };

  const pageGroupSize = 5;

  const itemsPerPage = showAll
    ? searchTerm.length
      ? filteredData.length
      : tableData.length
    : numberOfRows;
  const totalPages = Math.ceil(
    (searchTerm.length ? filteredData.length : tableData.length) / itemsPerPage
  );

  const goToNextPage = () => setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  const goToPage = (pageNumber: number) => setCurrentPage(pageNumber);

  const startPage = Math.max(1, currentPage - Math.floor(pageGroupSize / 2));
  const endPage = Math.min(totalPages, startPage + pageGroupSize - 1);

  return (
    <Styled.Container>
      <Styled.Table>
        <TableHead<T>
          columns={columns}
          handleSort={handleSort}
          sortConfig={sortConfig}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          checkBoxStyle={props.checkBoxStyle}
          onSelectionRow={props.onSelectionRow}
          onSelectionChange={props.onSelectionChange}
          tableData={searchTerm.length > 0 ? filteredData : tableData}
        />
        <TableBody<T>
          columns={columns}
          isLoading={isLoading}
          currentPage={currentPage}
          selectedRows={selectedRows}
          itemsPerPage={itemsPerPage}
          modalPosition={modalPosition}
          setSelectedRows={setSelectedRows}
          actionsStyles={props.actionsStyles}
          setModalPosition={setModalPosition}
          onSelectionRow={props.onSelectionRow}
          onSelectionChange={props.onSelectionChange}
          tableData={searchTerm.length > 0 ? filteredData : tableData}
        />
      </Styled.Table>
      <RenderConditional conditional={!isLoading && rows.length === 0}>
        <Styled.ContainerDescription>Nenhum registro encontrado.</Styled.ContainerDescription>
      </RenderConditional>

      <RenderConditional conditional={isLoading}>
        <Styled.ContainerSpinner>
          <CustomSpinner />
        </Styled.ContainerSpinner>
      </RenderConditional>
      <RenderConditional
        conditional={
          searchTerm.length > 0
            ? filteredData.length > numberOfRows
            : tableData.length > numberOfRows
        }
      >
        <Styled.PaginationContainer>
          <Styled.PageButton onClick={goToPreviousPage} disabled={currentPage === 1}>
            Anterior
          </Styled.PageButton>
          {[...Array(endPage - startPage + 1)].map((_, index) => {
            const pageNumber = startPage + index;

            return (
              <Styled.PageButton
                key={pageNumber}
                active={pageNumber === currentPage}
                onClick={() => goToPage(pageNumber)}
              >
                {pageNumber}
              </Styled.PageButton>
            );
          })}
          <Styled.PageButton onClick={goToNextPage} disabled={currentPage === totalPages}>
            Próxima
          </Styled.PageButton>
          <Styled.PageButton onClick={handleAllPages}>
            {showAll ? 'Voltar Paginação' : 'Ver todos'}
          </Styled.PageButton>
        </Styled.PaginationContainer>
      </RenderConditional>

      <RenderConditional conditional={!!modalPosition}>
        <Styled.ContainerTable onClick={() => setModalPosition(null)} />
      </RenderConditional>
    </Styled.Container>
  );
}
