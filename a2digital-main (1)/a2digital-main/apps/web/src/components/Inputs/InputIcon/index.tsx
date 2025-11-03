import type React from 'react';
import * as S from './styles';

interface InputIconProps {
  onClick: () => void;
  children: React.ReactNode;
}
export function InputIcon(props: InputIconProps) {
  return <S.Container onClick={props.onClick}>{props.children}</S.Container>;
}
