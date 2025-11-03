import React from 'react';

import { Icon } from '../Icon';
import * as S from './styles';

interface ChipProps {
  children: string;
  onClick: () => void;
  style?: React.CSSProperties;
}
export function Chip(props: ChipProps) {
  const [over, setOver] = React.useState(false);
  const color = over ? 'var(--primary)' : 'var(--tertiary)';

  return (
    <S.Container
      style={props.style}
      onMouseOver={() => setOver(true)}
      onMouseOut={() => setOver(false)}
    >
      <S.Title>{props.children}</S.Title>
      <S.ButtonClean onClick={props.onClick}>
        <Icon name="clean" width={14} height={14} color={color} />
      </S.ButtonClean>
    </S.Container>
  );
}
