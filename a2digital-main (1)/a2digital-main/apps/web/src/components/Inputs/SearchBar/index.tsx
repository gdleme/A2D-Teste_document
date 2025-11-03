'use client';

import { useRef, useState } from 'react';

import * as S from './styles';

import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';

interface SearchBarProps {
  readonly value: string;
  readonly placeholder: string;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  onChange: (value: string) => void;
}
export function SearchBar(props: Readonly<SearchBarProps>) {
  const ref = useRef<HTMLInputElement>();
  const [focus, setFocus] = useState(false);

  return (
    <S.Container onSubmit={props.onSubmit}>
      <S.TextInput
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        ref={ref}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
      />

      <input hidden={true} type="submit" />

      <S.ContainerSearch>
        <Icon name="search" width={24} height={24} />
      </S.ContainerSearch>

      <RenderConditional conditional={!props.value && !focus}>
        <S.PlaceHolder onClick={() => ref.current.focus()}>{props.placeholder}</S.PlaceHolder>
      </RenderConditional>
    </S.Container>
  );
}
