import { Title } from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import type React from 'react';
import * as S from './styles';

interface PriceContainerProps {
  description?: string;
  children: React.ReactNode;
  containerStyle?: React.CSSProperties;
  breadCrumbs: { name: string; link: string }[];
  modal?: () => React.ReactElement;
}
export function PriceContainer(props: PriceContainerProps) {
  return (
    <ContainerLayout breadCrumbs={props.breadCrumbs}>
      <>
        <Title>Listas de preços</Title>
        <S.Description>{props.description}</S.Description>
        {props.children}
        {props.modal && props.modal()}
      </>
    </ContainerLayout>
  );
}
