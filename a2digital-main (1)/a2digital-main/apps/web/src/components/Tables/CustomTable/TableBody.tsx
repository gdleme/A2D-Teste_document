import type React from 'react';

import { RenderConditional } from '@/components/RenderConditional';
import { Spinner } from '@/components/Spinner/styles';
import type { TableHeadColumns } from './TableHead';
import * as S from './styles';

interface TableBodyProps {
  checkbox: boolean;
  isLoading?: boolean;
  tableData: { id: string }[];
  columns: TableHeadColumns[];
  isAllSelectedItems: { id: string }[];
  setIsAllSelectedItems: React.Dispatch<React.SetStateAction<{ id: string }[]>>;
}
export function TableBody(props: TableBodyProps) {
  const { tableData = [], columns = [], checkbox = false } = props;

  function handleSelectedItem(item: { id: string }) {
    props.setIsAllSelectedItems((prevSelectedItems) => {
      const isItemSelected = prevSelectedItems.some((selectedItem) => selectedItem.id === item.id);

      if (isItemSelected) {
        return prevSelectedItems.filter((selectedItem) => selectedItem.id !== item.id);
      } else {
        return [...prevSelectedItems, item];
      }
    });
  }

  return (
    <S.ContainerBody>
      <RenderConditional conditional={!props.isLoading}>
        {tableData.map((data, index) => (
          <S.BodyItem key={data.id} index={index}>
            <RenderConditional conditional={checkbox}>
              <S.ContainerCheckbox style={{ marginBottom: 12 }}>
                <input
                  type="checkbox"
                  onChange={() => handleSelectedItem(data)}
                  checked={props.isAllSelectedItems.some((item) => item.id === data.id)}
                />
              </S.ContainerCheckbox>
            </RenderConditional>
            {columns.map((column) => {
              let tData = data[column.accessor] ? data[column.accessor] : '——';

              if (column.cell) {
                tData = column.cell(data);
              }

              if (column.renderCell) {
                tData = column.renderCell(data);
              }

              return (
                <S.BodyColumnItem
                  key={column.accessor}
                  align={column.headerAlign}
                  style={{ flex: column.flex, ...column.cellStyle }}
                >
                  {tData}
                </S.BodyColumnItem>
              );
            })}
          </S.BodyItem>
        ))}
      </RenderConditional>

      <RenderConditional conditional={props.isLoading}>
        <S.ContainerLoading>
          <Spinner style={{ width: 28, height: 28 }} />
        </S.ContainerLoading>
      </RenderConditional>

      <RenderConditional conditional={!props.tableData?.length}>
        <S.Title>Nenhum item encontado</S.Title>
      </RenderConditional>
    </S.ContainerBody>
  );
}
