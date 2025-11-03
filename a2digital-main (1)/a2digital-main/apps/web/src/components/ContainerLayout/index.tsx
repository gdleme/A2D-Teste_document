import type React from 'react';
import { useState } from 'react';

import { Header } from '../Header';
import { RenderConditional } from '../RenderConditional';
import { Sidebar as NewSideBar } from '../side-bar';
import * as S from './styles';

import { useUser } from '@/hooks/useUser';

interface ContainerLayoutProps {
  readonly style?: React.CSSProperties;
  readonly children: React.ReactElement | React.ReactElement[];
  readonly breadCrumbs?: { name: string; link: string }[];
}
export function ContainerLayout(props: ContainerLayoutProps) {
  const { user } = useUser();
  const [isOpen] = useState(false);

  return (
    <S.Container>
      <S.Header width={isOpen ? 100 : 0}>
        <Header breadCrumbs={props.breadCrumbs} />
      </S.Header>

      <RenderConditional conditional={user?.type === 'CUSTOMER'}>
        <NewSideBar />
      </RenderConditional>

      <RenderConditional conditional={user?.type === 'A2'}>
        <NewSideBar />
      </RenderConditional>
      <S.Main width={isOpen ? 100 : 0}>{props.children}</S.Main>
    </S.Container>
  );
}
