import React from 'react';

import { InputIcon } from '../InputIcon';
import { InputWrapper } from '../InputWrapper';
import * as S from './styles';

import { Icon } from '@/components/Icon';

interface TextFieldSearchProps {
  label: string;
  value: string;
  message?: string;
  placeholder?: string;
  onChange: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
}
export function TextFieldSearch(props: TextFieldSearchProps) {
  const [focused, setFocused] = React.useState(false);

  return (
    <S.Container>
      <InputWrapper
        focused={focused}
        label={props.label}
        value={props.value}
        color={focused ? 'focused' : 'blur'}
      >
        <S.TextInput
          type={props.type}
          value={props.value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => props.onChange(e.target.value)}
          placeholder={focused ? props.placeholder : ' '}
        />

        <InputIcon onClick={() => {}}>
          <Icon name="search" width={24} height={24} color="--neutral-variant-30" />
        </InputIcon>
      </InputWrapper>
    </S.Container>
  );
}
