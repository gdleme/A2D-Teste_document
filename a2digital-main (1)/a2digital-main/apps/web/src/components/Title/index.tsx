'use client';
import type React from 'react';
import * as S from './styles';

export function Title({ children, style }: { children: string; style?: React.CSSProperties }) {
  return <S.Container style={style}>{children}</S.Container>;
}
