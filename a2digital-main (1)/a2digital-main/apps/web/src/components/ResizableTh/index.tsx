import React from 'react';

interface Props {
  width?: number;
  locked?: boolean;
  columnKey: string;
  children: React.ReactNode;
  onResize: (key: string, width: number) => void;
  onMove: (draggedKey: string, targetKey: string) => void;
}

export function ResizableTh({ children, columnKey, onResize, width, onMove, locked }: Props) {
  const isResizing = React.useRef(false);
  const thRef = React.useRef<HTMLTableCellElement>(null);

  React.useEffect(() => {
    const th = thRef.current;
    if (!th) return;

    let startX = 0;
    let startWidth = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (!isResizing.current) return;
      const newWidth = Math.min(Math.max(startWidth + (e.clientX - startX), 100), 700);
      onResize(columnKey, newWidth);
    };

    const onMouseUp = () => {
      if (isResizing.current) {
        isResizing.current = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      e.stopPropagation();
      isResizing.current = true;
      startX = e.clientX;
      startWidth = th.offsetWidth;

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const resizer = th.querySelector('.column-resizer');
    resizer?.addEventListener('mousedown', onMouseDown);

    const onDragStart = (e: DragEvent) => {
      if (isResizing.current || locked) {
        e.preventDefault();
        return;
      }
      e.dataTransfer?.setData('text/plain', columnKey);
      e.dataTransfer!.effectAllowed = 'move';
    };

    const onDragOver = (e: DragEvent) => {
      e.preventDefault();
      e.dataTransfer!.dropEffect = 'move';
    };

    const onDrop = (e: DragEvent) => {
      if (locked) return;
      e.preventDefault();
      const draggedKey = e.dataTransfer?.getData('text/plain');
      if (draggedKey && draggedKey !== columnKey) {
        onMove(draggedKey, columnKey);
      }
    };

    th.setAttribute('draggable', locked ? 'false' : 'true');
    th.addEventListener('dragstart', onDragStart);
    th.addEventListener('dragover', onDragOver);
    th.addEventListener('drop', onDrop);

    return () => {
      resizer?.removeEventListener('mousedown', onMouseDown);
      th.removeEventListener('dragstart', onDragStart);
      th.removeEventListener('dragover', onDragOver);
      th.removeEventListener('drop', onDrop);
    };
  }, [columnKey, onResize, onMove, locked]);

  return (
    <th
      ref={thRef}
      style={{
        position: 'relative',
        width,
        borderRight: '2px solid #d1d5db',
        paddingLeft: 5,
        cursor: locked ? 'not-allowed' : 'move'
      }}
    >
      {children}
      <div
        className="column-resizer"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          height: '100%',
          width: 5,
          cursor: 'col-resize',
          userSelect: 'none'
        }}
      />
    </th>
  );
}
