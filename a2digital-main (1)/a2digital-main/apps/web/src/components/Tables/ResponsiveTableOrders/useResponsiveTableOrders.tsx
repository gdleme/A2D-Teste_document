import { SharedIcon } from '@/components/Icon/Icons';
import { Report, ReportOffSharp } from '@mui/icons-material';
import Image from 'next/image';
import { useState } from 'react';

type IUseResponsiveTableOrders<T> = {
  rows: T[];
  totalPages?: number;
  numberOfRows?: number;
  onChangePage?: (page: number) => void;
  onChangePer?: (value: number) => void;
  selectedRows: { id: string; type: string }[];
  setSelectedRows?: React.Dispatch<React.SetStateAction<{ id: string; type: string }[]>>;
};

export function useResponsiveTableOrders<T>(props: IUseResponsiveTableOrders<T>) {
  const { rows = [] } = props;
  const [showAll, setShowAll] = useState(false);
  const { totalPages = 1 } = props;
  const [currentPage, setCurrentPage] = useState(1);

  const [sortConfig, setSortConfig] = useState<{ key: string; direction: string } | null>(null);

  function renderRow(column: any, row: any, isIcon = false, isSharedIcon = true) {
    if (column.key === 'category' && isSharedIcon) {
      return (
        <div className="store-icon-container">
          <SharedIcon
            className="store-icon"
            onClick={() => column.onPress?.(row)}
            style={{ cursor: 'pointer', width: '28px', height: '28px' }}
          />
          {column.cell(row)}
        </div>
      );
    }

    if (!isSharedIcon && column.key === 'category') {
      return <div style={{ paddingLeft: 30 }}>{column.cell(row)}</div>;
    }

    if (column.key === 'ticket' && isIcon) {
      return (
        <img
          alt="printer"
          className="store-icon"
          src="/images/printer.png"
          onClick={() => column.onPress?.(row)}
        />
      );
    }

    if (column.key === 'report' && isIcon) {
      return (
        <Image
          alt="report"
          className="store-icon"
          onClick={() => column.onPress?.(row)}
          src={require('@/assets/images/report.png')}
          style={{ cursor: 'pointer', width: '24px', height: '24px' }}
        />
      );
    }

    if (column.cell) return column.cell(row);

    if (column.render) return column.render(row);

    return row[column.key] || '-';
  }

  function renderHeader(column: any) {
    if (typeof column.label === 'function') return column.label(column);

    return column.label;
  }

  const pageGroupSize = 5;

  const goToNextPage = () => {
    setCurrentPage((prevPage) => {
      const nextPage = Math.min(prevPage + 1, totalPages);
      props.onChangePage?.(nextPage);
      return nextPage;
    });
  };
  const goToPreviousPage = () => {
    setCurrentPage((prevPage) => {
      const previousPage = Math.max(prevPage - 1, 1);
      props.onChangePage?.(previousPage);
      return previousPage;
    });
  };

  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    props.onChangePage?.(pageNumber);
  };

  const startPage = Math.max(1, currentPage - Math.floor(pageGroupSize / 2));
  const endPage = Math.min(totalPages, startPage + pageGroupSize - 1);

  function handleAllPages() {
    setShowAll((prev) => !prev);
    props.onChangePer?.(props.numberOfRows === 9999999 ? 15 : 9999999);
  }

  function handleSelectAllRows() {
    if (props.selectedRows.length) {
      props.setSelectedRows([]);
    } else {
      const allRows = rows.map((row: T & { id: string; type: string }) => ({
        id: row.id,
        type: row.type
      }));
      props.setSelectedRows(allRows);
    }
  }

  function handleSelectRow(id: string, type: string) {
    const isSelected = props.selectedRows.some((r) => r.id === id);
    if (isSelected) {
      props.setSelectedRows(props.selectedRows.filter((r) => r.id !== id));
    } else {
      props.setSelectedRows([...props.selectedRows, { id, type }]);
    }
  }

  function handleSort(key: string, direction: string, column: any) {
    setSortConfig({ key, direction });
    column?.onSort?.(key, direction);
  }

  return {
    showAll,
    endPage,
    goToPage,
    totalPages,
    renderRow,
    startPage,
    sortConfig,
    currentPage,
    renderHeader,
    goToNextPage,
    handleSort,
    handleAllPages,
    goToPreviousPage,
    handleSelectAllRows,
    handleSelectRow
  };
}
