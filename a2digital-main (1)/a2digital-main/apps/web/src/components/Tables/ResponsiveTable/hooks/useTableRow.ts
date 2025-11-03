import React from 'react';

import type { ResponsiveTableColumnsProps } from '../TableHead';

interface IUseTableRow {
  selectedRow: number;
  selectedOneRow: string;
  selectedRows: Set<string>;
  setSelectedRow: (value: number) => void;
  onSelectionRow?: (rowId: string) => void;
  setSelectedOneRow: (rowId: string) => void;
  onSelectionChange?: (selectedIds: string[]) => void;
  setModalPosition: (value: { left: number; top: number }) => void;
  setSelectedRows: React.Dispatch<React.SetStateAction<Set<string>>>;
}

export const useTableRow = (props: IUseTableRow) => {
  const [isHovered, setIsHovered] = React.useState(-1);

  const handleIconClick = (event: React.MouseEvent, rowIndex: number) => {
    const { top, left } = event.currentTarget.getBoundingClientRect();

    props.setModalPosition({ top, left });

    props.setSelectedRow(rowIndex);
  };

  const handleSelectRow = (id: string) => {
    const newSelectedRows = new Set(props.selectedRows);

    if (newSelectedRows.has(id)) {
      newSelectedRows.delete(id);
    } else {
      newSelectedRows.add(id);
    }

    props.setSelectedRows(newSelectedRows);

    props.onSelectionChange && props.onSelectionChange(Array.from(newSelectedRows));
  };

  const handleOnSelectRow = (id: string) => {
    if (props.selectedOneRow === id) {
      props.setSelectedOneRow('');
    } else {
      props.setSelectedOneRow(id);
    }

    props.onSelectionRow && props.onSelectionRow(props.selectedOneRow !== id ? id : '');
  };

  const showRowActionConditional = (column: ResponsiveTableColumnsProps<object>, row: object) => {
    if (column.key !== 'actions') return false;

    if (
      column.actions.length === 1 &&
      !column.actions.some((item) => item.visible === undefined || item.visible(row))
    ) {
      return false;
    }

    return true;
  };

  const handleMouseEnter = (index: number) => {
    setIsHovered(index);
  };

  const handleMouseLeave = () => {
    setIsHovered(null);
  };

  return {
    isHovered,
    handleOnSelectRow,
    handleSelectRow,
    handleIconClick,
    handleMouseEnter,
    handleMouseLeave,
    showRowActionConditional
  };
};
