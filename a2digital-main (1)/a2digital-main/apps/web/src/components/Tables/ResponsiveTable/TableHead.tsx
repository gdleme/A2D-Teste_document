import type React from 'react';

import * as Styled from './styles';

import { ArrowDown, ArrowUp } from '@/components/Icon/Icons';
import { RenderConditional } from '@/components/RenderConditional';

export interface Action<T> {
  key: string;
  icon: any;
  visible?: (row: T) => boolean;
  label: string | ((row: T) => string);
  action: (row: T, data?: object, callback?: () => void) => void;
}

export interface ResponsiveTableColumnsProps<T> {
  key: string;
  keys?: string;
  label: string;
  filter?: boolean;
  editable?: boolean;
  sortable?: boolean;
  actions?: Action<T>[];
  cell?: (data: T) => void;
  styles?: React.CSSProperties;
  renderCell?: (data: T) => JSX.Element;
}

interface TableHeadProps<T> {
  tableData: T[];
  selectedRows: Set<string>;
  checkBoxStyle?: React.CSSProperties;
  handleSort: (value: string) => void;
  onSelectionRow?: (rowId: string) => void;
  columns: ResponsiveTableColumnsProps<T>[];
  sortConfig: { key: string; direction: string };
  setSelectedRows: (value: Set<string>) => void;
  onSelectionChange?: (value: string[]) => void;
}

export function TableHead<T>({
  columns = [],
  tableData = [],
  sortConfig,
  handleSort,
  checkBoxStyle,
  selectedRows,
  onSelectionRow,
  setSelectedRows,
  onSelectionChange
}: TableHeadProps<T>) {
  const toggleSelectRow = () => {
    if (selectedRows.size === tableData.length) {
      setSelectedRows(new Set());

      onSelectionChange && onSelectionChange([]);
    } else {
      const allIds = tableData.map((row: T & { id: string }) => row.id);
      setSelectedRows(new Set(allIds));

      onSelectionChange && onSelectionChange(allIds);
    }
  };

  return (
    <Styled.Thead>
      <Styled.Tr>
        <Styled.Th>
          <Styled.Checkbox
            onClick={toggleSelectRow}
            checked={selectedRows.size === tableData.length}
            style={{ ...checkBoxStyle, opacity: onSelectionRow ? 0 : 1 }}
          >
            {selectedRows.size === tableData.length && <Styled.Checked />}
          </Styled.Checkbox>
        </Styled.Th>
        {columns.map((column) => (
          <Styled.Th key={column.key} style={column.styles} onClick={() => handleSort(column.key)}>
            {column.label}
            <RenderConditional conditional={column.key !== 'actions'}>
              <RenderConditional conditional={sortConfig && sortConfig.key === column.key}>
                <RenderConditional conditional={sortConfig?.direction === 'ascending'}>
                  <ArrowUp />
                </RenderConditional>
                <RenderConditional conditional={sortConfig?.direction !== 'ascending'}>
                  <ArrowDown />
                </RenderConditional>
              </RenderConditional>

              <RenderConditional conditional={sortConfig?.key !== column.key}>
                <ArrowDown />
              </RenderConditional>
            </RenderConditional>
          </Styled.Th>
        ))}
      </Styled.Tr>
    </Styled.Thead>
  );
}
