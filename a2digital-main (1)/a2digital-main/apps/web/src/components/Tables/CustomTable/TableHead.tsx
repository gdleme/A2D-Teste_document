import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import type React from 'react';
import { useState } from 'react';
import * as S from './styles';

export type TableHeadColumns = {
  flex?: number;
  width?: number;
  label: string;
  accessor: string;
  sortable: boolean;
  cellStyle?: React.CSSProperties;
  cell?: (data: { id: string }) => string;
  onSelected?: (data: { id: string }) => void;
  headerAlign?: React.CSSProperties['justifyContent'];
  renderCell?: (data: { id: string }) => React.ReactNode;
};

interface TableHeadProps {
  checkbox: boolean;
  isAllSelected: boolean;
  columns: TableHeadColumns[];
  setIsAllSelected: (value: boolean) => void;
  handleSorting: (params: string, sortOrder: string) => void;
}
export function TableHead(props: TableHeadProps) {
  const { columns = [] } = props;

  const [order, setOrder] = useState('asc');
  const [sortField, setSortField] = useState('');

  const handleSortingChange = (accessor: string) => {
    const sortOrder = accessor === sortField && order === 'asc' ? 'desc' : 'asc';
    setSortField(accessor);
    setOrder(sortOrder);
    props.handleSorting(accessor, sortOrder);
  };

  return (
    <S.ContainerHeader>
      <RenderConditional conditional={props.checkbox}>
        <S.ContainerCheckbox>
          <input
            type="checkbox"
            className="custom-checkbox"
            checked={props.isAllSelected}
            onChange={() => props.setIsAllSelected(!props.isAllSelected)}
          />
        </S.ContainerCheckbox>
      </RenderConditional>
      {columns.map((item) => (
        <S.HeaderItem
          key={item.accessor}
          align={item.headerAlign}
          style={{ flex: item.flex }}
          onClick={item.sortable ? () => handleSortingChange(item.accessor) : null}
        >
          <S.HeaderItemTitle>
            {item.label}
            <RenderConditional conditional={item.sortable}>
              <Icon
                name="sort"
                color="--grey-200"
                width={24}
                height={24}
                style={{ position: 'initial', marginLeft: 4 }}
              />
            </RenderConditional>
          </S.HeaderItemTitle>
        </S.HeaderItem>
      ))}
    </S.ContainerHeader>
  );
}
