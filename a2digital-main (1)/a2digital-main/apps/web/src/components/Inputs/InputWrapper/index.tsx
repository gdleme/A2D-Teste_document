import type React from 'react';

import * as S from './styles';

interface InputWrapperProps {
  label: string;
  value: string;
  focused: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  color: 'focused' | 'blur' | 'disabled' | 'error';
}
export function InputWrapper(props: InputWrapperProps) {
  const { focused = false } = props;
  const primary = 'var(--primary)';
  const neutral = 'var(--neutral-variant-30)';
  const disabled = 'var(--neutral-80)';
  const error = 'var(--error)';

  const color = {
    focused: {
      labelColor: primary,
      borderColor: primary
    },
    blur: {
      borderColor: neutral,
      labelColor: neutral
    },
    disabled: {
      labelColor: disabled,
      borderColor: disabled
    },
    error: {
      labelColor: error,
      borderColor: error
    }
  };

  return (
    <S.Container color={color[props.color]} style={props.style}>
      {props.children}

      <S.Label color={color[props.color]} selected={focused || !!props.value}>
        {props.label}
      </S.Label>
    </S.Container>
  );
}
