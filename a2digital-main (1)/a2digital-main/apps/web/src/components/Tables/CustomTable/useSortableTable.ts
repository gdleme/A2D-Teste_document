import { useEffect, useState } from 'react';

export const useSortableTable = (data: { id: string }[]) => {
  const [tableData, setTableData] = useState<{ id: string }[]>(data);

  useEffect(() => {
    setTableData(data);
  }, [data]);

  const handleSorting = (sortField: string, sortOrder: string) => {
    if (sortField) {
      const sorted = [...tableData].sort((a, b) => {
        if (a[sortField] === null) return 1;

        if (b[sortField] === null) return -1;

        if (a[sortField] === null && b[sortField] === null) return 0;

        return (
          a[sortField].toString().localeCompare(b[sortField].toString(), undefined, {
            numeric: true
          }) * (sortOrder === 'asc' ? 1 : -1)
        );
      });
      setTableData(sorted);
    }
  };

  return { tableData, handleSorting };
};
