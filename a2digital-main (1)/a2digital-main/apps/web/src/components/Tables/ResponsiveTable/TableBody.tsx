import type React from 'react';
import { type Dispatch, type SetStateAction, useState } from 'react';

import type { ResponsiveTableColumnsProps } from './TableHead';
import { TableRow } from './TableRow';
import * as Styled from './styles';

import { RenderConditional } from '@/components/RenderConditional';

interface TableBodyProps<T> {
  tableData: T[];
  isLoading: boolean;
  currentPage: number;
  itemsPerPage: number;
  selectedRows: Set<string>;
  actionsStyles?: React.CSSProperties;
  onSelectionRow?: (rowId: string) => void;
  columns: ResponsiveTableColumnsProps<T>[];
  modalPosition: { top: number; left: number };
  onSelectionChange?: (selectedIds: string[]) => void;
  setSelectedRows: Dispatch<SetStateAction<Set<string>>>;
  setModalPosition: (value: { left: number; top: number }) => void;
}
export function TableBody<T>({
  columns = [],
  currentPage,
  itemsPerPage,
  tableData = [],
  ...props
}: TableBodyProps<T>) {
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const [selectedOneRow, setSelectedOneRow] = useState('');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const currentItems = tableData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <Styled.Tbody>
      <RenderConditional conditional={!props.isLoading}>
        {currentItems.map((row, rowIndex) => (
          <TableRow<T>
            row={row}
            key={rowIndex}
            columns={columns}
            rowIndex={rowIndex}
            selectedRow={selectedRow}
            selectedOneRow={selectedOneRow}
            setSelectedRow={setSelectedRow}
            setSelectedOneRow={setSelectedOneRow}
            {...props}
          />
        ))}
      </RenderConditional>
    </Styled.Tbody>
  );
}
