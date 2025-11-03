import type React from 'react';
import { useEffect, useRef } from 'react';

import type { Action, ResponsiveTableColumnsProps } from './TableHead';
import * as Styled from './styles';

interface Props<T> {
  row: T;
  actionsStyles?: React.CSSProperties;
  column: ResponsiveTableColumnsProps<T>;
  setModalPosition: (value: { top: number; left: number } | null) => void;
  modalPosition: { top: number; left: number };
}
export function ActionsModal<T>({
  modalPosition,
  column,
  row,
  setModalPosition,
  actionsStyles
}: Props<T>) {
  const ref = useRef<HTMLDivElement>();

  async function handleSubmit(action: Action<T>) {
    await action.action(row, modalPosition);

    setModalPosition(null);
  }

  useEffect(() => {
    if (ref.current) {
      const { bottom, height } = ref.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (bottom > viewportHeight) {
        setModalPosition({ top: modalPosition.top - height - 10, left: modalPosition.left });
      }
    }
  }, []);

  return (
    <Styled.ActionsModal
      ref={ref}
      style={{ top: modalPosition.top - 10, left: modalPosition.left - 98, ...actionsStyles }}
    >
      {column.actions
        ?.filter((action) => action.visible === undefined || action.visible(row))
        .map((action, index) => (
          <Styled.ActionButtonItem key={index} onClick={() => handleSubmit(action)}>
            {action.icon()}{' '}
            <span style={{ marginLeft: 10 }}>
              {typeof action.label === 'function' ? action.label(row) : action.label}
            </span>
          </Styled.ActionButtonItem>
        ))}
    </Styled.ActionsModal>
  );
}
