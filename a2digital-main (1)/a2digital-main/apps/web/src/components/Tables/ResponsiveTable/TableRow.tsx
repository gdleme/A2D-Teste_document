import type React from 'react';
import type { Dispatch, SetStateAction } from 'react';

import { ActionsModal } from './ActionsModal';
import type { ResponsiveTableColumnsProps } from './TableHead';
import { useTableRow } from './hooks/useTableRow';
import * as Styled from './styles';

import * as Icons from '@/components/Icon/Icons';
import { RenderConditional } from '@/components/RenderConditional';

interface TableRowProps<T> {
  row: T;
  rowIndex: number;
  isLoading: boolean;
  selectedRow: number;
  selectedOneRow: string;
  selectedRows: Set<string>;
  actionsStyles?: React.CSSProperties;
  onSelectionRow?: (rowId: string) => void;
  setSelectedOneRow: (rowId: string) => void;
  columns: ResponsiveTableColumnsProps<T>[];
  setSelectedRow: (value: number) => void;
  modalPosition: { top: number; left: number };
  onSelectionChange?: (selectedIds: string[]) => void;
  setSelectedRows: Dispatch<SetStateAction<Set<string>>>;
  setModalPosition: (value: { left: number; top: number }) => void;
}

export function TableRow<T>({ columns = [], row, rowIndex, ...props }: TableRowProps<T>) {
  const { isHovered, ...state } = useTableRow(props);

  return (
    <Styled.Tr>
      <Styled.Td>
        <RenderConditional conditional={!props.onSelectionRow}>
          <Styled.ContainerCheckbox
            onClick={() => state.handleSelectRow(row['id'])}
            $checked={props.selectedRows.has(row['id'])}
          >
            <RenderConditional conditional={props.selectedRows.has(row['id'])}>
              <Icons.TableCheckboxIcon />
            </RenderConditional>
          </Styled.ContainerCheckbox>
        </RenderConditional>

        <RenderConditional conditional={!!props.onSelectionRow}>
          <div style={{ marginLeft: 5 }}>
            <RenderConditional conditional={props.selectedOneRow === row['id']}>
              <Icons.CheckBoxOnIcon onClick={() => state.handleOnSelectRow(row['id'])} />
            </RenderConditional>

            <RenderConditional conditional={!props.selectedOneRow === row['id']}>
              <Icons.CheckBoxOffIcon onClick={() => state.handleOnSelectRow(row['id'])} />
            </RenderConditional>
          </div>
        </RenderConditional>
      </Styled.Td>

      {columns.map((column, index) => (
        <Styled.Td
          key={column.key}
          style={column.styles}
          onMouseLeave={() => column.keys && row[column.keys] && state.handleMouseLeave()}
        >
          {column.cell
            ? column.cell(row)
            : column.renderCell
              ? column.renderCell(row)
              : row[column.key]}

          <RenderConditional conditional={Boolean(column.keys && row[column.keys])}>
            <Icons.AlertCircleIcon
              style={{ marginLeft: 10, marginBottom: -1, cursor: 'pointer' }}
              onMouseEnter={(event) =>
                column.keys && row[column.keys] && state.handleMouseEnter(index)
              }
            />
          </RenderConditional>

          <RenderConditional conditional={isHovered === index}>
            <Styled.ContainerInfoMessage>{row[column.keys]}</Styled.ContainerInfoMessage>
          </RenderConditional>

          <RenderConditional conditional={column.actions?.length > 1}>
            <RenderConditional
              conditional={state.showRowActionConditional(
                column as ResponsiveTableColumnsProps<object>,
                row as object
              )}
            >
              <Styled.ActionButton onClick={(e) => state.handleIconClick(e, rowIndex)}>
                <Icons.ActionsIcon style={{ cursor: 'pointer' }} />
              </Styled.ActionButton>
            </RenderConditional>
          </RenderConditional>

          <RenderConditional
            conditional={
              column.actions?.length === 1 &&
              !column?.actions.some((item) => item?.key === 'download')
            }
          >
            <RenderConditional
              conditional={state.showRowActionConditional(
                column as ResponsiveTableColumnsProps<object>,
                row as object
              )}
            >
              <Styled.ActionButton onClick={() => column?.actions[0]?.action(row)}>
                {column?.actions?.length && column?.actions[0]?.icon()}
              </Styled.ActionButton>
            </RenderConditional>
          </RenderConditional>

          <RenderConditional
            conditional={
              column.actions?.length === 1 &&
              column?.actions.some((item) => item?.key === 'download')
            }
          >
            <RenderConditional
              conditional={column.actions?.some(
                (item) => item.visible === undefined || item.visible(row)
              )}
            >
              <Styled.ActionButton onClick={() => column?.actions[0]?.action(row)}>
                <Icons.DownloadIcon style={{ cursor: 'pointer' }} />
              </Styled.ActionButton>
            </RenderConditional>
          </RenderConditional>

          <RenderConditional conditional={props.modalPosition && props.selectedRow === rowIndex}>
            <ActionsModal<T>
              row={row}
              column={column}
              modalPosition={props.modalPosition}
              actionsStyles={props.actionsStyles}
              setModalPosition={props.setModalPosition}
            />
          </RenderConditional>
        </Styled.Td>
      ))}
    </Styled.Tr>
  );
}
