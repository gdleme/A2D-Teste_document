import { ArrowDown, ArrowUp, TableCheckboxIcon } from '@/components/Icon/Icons';
import { RenderConditional } from '@/components/RenderConditional';
import { ResizableTh } from '@/components/ResizableTh';
import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { useResponsiveTableOrders } from './useResponsiveTableOrders';
import './styles.css';
import { CustomSpinner } from '@/components/Spinner';
import type { CompanyWithProject } from '@/schemas';

export interface ResponsiveTableOrdersColumns<T> {
  key: string;
  sortable?: boolean;
  onPress?: (row: T) => void;
  style?: React.CSSProperties;
  cell?: (row: T) => React.ReactNode;
  label: string | ((row: T) => JSX.Element);
  onSort?: (key: string, direction: string) => void;
}

interface Props<T> {
  rows: T[];
  openRows: string[];
  isLoading?: boolean;
  totalPages?: number;
  openSubRows: string[];
  numberOfRows?: number;
  hasPagination?: boolean;
  openSubSubRows: string[];
  onChangePer?: (value: number) => void;
  onChangePage?: (page: number) => void;
  columns: ResponsiveTableOrdersColumns<T>[];
  selectedRows: { id: string; type: string }[];
  setSelectedRows?: React.Dispatch<React.SetStateAction<{ id: string; type: string }[]>>;
}

const LOCAL_STORAGE_KEY = '@A2_Responsive_Table_Orders_Column_Widths';

export function ResponsiveTableOrders<
  T extends { id: string; projects: Array<CompanyWithProject['companies_with_projects'][0]> }
>(props: Props<T>) {
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});
  const {
    columns = [],
    rows = [],
    openRows = [],
    openSubRows = [],
    isLoading = false,
    openSubSubRows = [],
    selectedRows = [],
    hasPagination = true
  } = props;

  const [internalColumns, setInternalColumns] = useState(props.columns || []);
  const { renderHeader, renderRow, ...state } = useResponsiveTableOrders(props);

  const handleResize = (key: string, width: number) => {
    setColumnWidths((prev) => {
      const updated = { ...prev, [key]: width };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const handleMove = (draggedKey: string, targetKey: string) => {
    setInternalColumns((prev) => {
      const newColumns = [...prev];
      const draggedIndex = newColumns.findIndex((c) => c.key === draggedKey);
      const targetIndex = newColumns.findIndex((c) => c.key === targetKey);

      if (draggedIndex === -1 || targetIndex === -1) return prev;

      const LOCKED_COLUMNS = 2;
      if (draggedIndex < LOCKED_COLUMNS || targetIndex < LOCKED_COLUMNS) {
        return prev;
      }

      const [draggedCol] = newColumns.splice(draggedIndex, 1);

      newColumns.splice(targetIndex, 0, draggedCol);

      return newColumns;
    });
  };

  useEffect(() => {
    const savedWidths = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedWidths) {
      setColumnWidths(JSON.parse(savedWidths));
    }
  }, []);

  useEffect(() => {
    setInternalColumns(columns);
  }, [columns]);

  return (
    <div>
      <div className="customer-orders-table-scroll-container">
        <table className="customer-orders-table">
          <thead>
            <tr>
              <th style={{ padding: '0 12px 0 10px' }}>
                <button
                  onClick={state.handleSelectAllRows}
                  aria-checked={selectedRows.length > 0}
                  className="customer-orders-table-checkbox-column"
                >
                  <RenderConditional conditional={selectedRows.length > 0}>
                    <p className="customer-orders-table-checkbox" />
                  </RenderConditional>
                </button>
              </th>
              {internalColumns.map((column, index) => (
                <ResizableTh
                  key={column.key}
                  locked={index < 2}
                  onMove={handleMove}
                  columnKey={column.key}
                  onResize={handleResize}
                  width={
                    columnWidths[column.key] ??
                    Number.parseInt(column.style?.width?.toString() || '150')
                  }
                >
                  {renderHeader(column)}
                  <RenderConditional conditional={column.sortable}>
                    <RenderConditional
                      conditional={state.sortConfig && state.sortConfig.key === column.key}
                    >
                      <RenderConditional conditional={state.sortConfig?.direction === 'ascending'}>
                        <ArrowUp
                          onClick={() => state.handleSort(column.key, 'descending', column)}
                        />
                      </RenderConditional>

                      <RenderConditional conditional={state.sortConfig?.direction === 'descending'}>
                        <ArrowDown
                          onClick={() => state.handleSort(column.key, 'ascending', column)}
                        />
                      </RenderConditional>
                    </RenderConditional>

                    <RenderConditional conditional={state.sortConfig?.key !== column.key}>
                      <ArrowUp
                        style={{ marginRight: -6 }}
                        onClick={() => state.handleSort(column.key, 'descending', column)}
                      />
                      <ArrowDown
                        onClick={() => state.handleSort(column.key, 'ascending', column)}
                      />
                    </RenderConditional>
                  </RenderConditional>
                </ResizableTh>
              ))}
            </tr>
          </thead>

          <tbody>
            <RenderConditional conditional={isLoading}>
              <tr>
                <td colSpan={12} style={{ height: 60 }}>
                  <div className="flex justify-center items-center">
                    <CustomSpinner />
                  </div>
                </td>
              </tr>
            </RenderConditional>

            <RenderConditional conditional={rows.length === 0 && !isLoading}>
              <tr>
                <td colSpan={12} style={{ height: 60, textAlign: 'center' }}>
                  Nenhum pedido encontrado.
                </td>
              </tr>
            </RenderConditional>
            <RenderConditional conditional={!isLoading && rows.length > 0}>
              {rows.map((row) => (
                <React.Fragment key={row.id}>
                  <tr key={row.id}>
                    <React.Fragment key={row.id}>
                      <td style={{ padding: '0 10px' }}>
                        <button
                          className="customer-orders-table-checkbox-row"
                          data-checked={selectedRows?.some((r) => r.id === row.id)}
                          onClick={() => state.handleSelectRow(row.id, 'package')}
                        >
                          <RenderConditional
                            conditional={selectedRows.some((r) => r.id === row.id)}
                          >
                            <TableCheckboxIcon />
                          </RenderConditional>
                        </button>
                      </td>
                      {internalColumns.map((column) => (
                        <td key={column.key} style={{ paddingLeft: 5 }}>
                          {renderRow(column, row, false)}
                        </td>
                      ))}
                    </React.Fragment>
                  </tr>

                  <RenderConditional conditional={openRows.includes(row.id)}>
                    {row.projects?.map((project: any) => (
                      <React.Fragment key={project.id}>
                        <tr key={`${row.id}-${project.id}`}>
                          <td style={{ padding: '0 10px', background: '#ebebeb' }}>
                            <button
                              className="customer-orders-table-checkbox-row"
                              data-checked={selectedRows.some((r) => r.id === project.id)}
                              onClick={() => state.handleSelectRow(project.id, 'project')}
                            >
                              <RenderConditional
                                conditional={selectedRows.some((r) => r.id === project.id)}
                              >
                                <TableCheckboxIcon />
                              </RenderConditional>
                            </button>
                          </td>

                          {internalColumns.map((column) => (
                            <td
                              key={column.key}
                              className="order-item-td"
                              style={{ paddingLeft: 5 }}
                            >
                              {renderRow(column, project, true)}
                            </td>
                          ))}
                        </tr>

                        <RenderConditional conditional={openSubRows.includes(project.id)}>
                          {project.scopes?.map((scope) => (
                            <React.Fragment key={`${row.id}-${scope.id}`}>
                              <tr>
                                <td style={{ padding: '0 10px' }} className="order-subitem-td" />
                                {internalColumns.map((column) => (
                                  <td
                                    key={column.key}
                                    className="order-subitem-td"
                                    style={{ paddingLeft: 10, paddingRight: 10, ...column.style }}
                                  >
                                    {renderRow(column, scope, false, false)}
                                  </td>
                                ))}
                              </tr>

                              <RenderConditional conditional={openSubSubRows.includes(scope.id)}>
                                {scope.tasks?.map((task) => (
                                  <tr key={`${row.id}-${scope.id}-${task.id}`}>
                                    <td
                                      style={{ padding: '0 10px' }}
                                      className="order-subitem-td"
                                    />
                                    {internalColumns.map((column) => (
                                      <td
                                        key={column.key}
                                        className="order-subitem-td"
                                        style={{ paddingLeft: 5, ...column.style }}
                                      >
                                        {renderRow(column, task, false, false)}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </RenderConditional>
                            </React.Fragment>
                          ))}
                        </RenderConditional>
                      </React.Fragment>
                    ))}
                  </RenderConditional>
                </React.Fragment>
              ))}
            </RenderConditional>
          </tbody>
        </table>
      </div>

      <RenderConditional conditional={hasPagination}>
        <div className="customer-orders-table-pagination">
          <button
            onClick={state.goToPreviousPage}
            disabled={state.currentPage === 1}
            className="customer-orders-table-pagination-button"
          >
            Anterior
          </button>
          {[...Array(state.endPage - state.startPage + 1)].map((_, index) => {
            const pageNumber = state.startPage + index;

            return (
              <button
                key={pageNumber}
                onClick={() => state.goToPage(pageNumber)}
                disabled={pageNumber === state.currentPage}
                className="customer-orders-table-pagination-button"
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            onClick={state.goToNextPage}
            disabled={state.currentPage === state.totalPages}
            className="customer-orders-table-pagination-button"
          >
            Próxima
          </button>
          <button
            onClick={state.handleAllPages}
            className="customer-orders-table-pagination-button"
          >
            {state.showAll ? 'Voltar Paginação' : 'Ver todos'}
          </button>
        </div>
      </RenderConditional>
    </div>
  );
}
