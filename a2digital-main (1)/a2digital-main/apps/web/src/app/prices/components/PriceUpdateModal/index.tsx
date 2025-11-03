import React from 'react';

import * as S from './styles';

import { Button, ButtonText } from '@/components';
import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';

interface PriceUpdateModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onBack: () => void;
  onSave: () => void;
  loading?: boolean;
  description?: string;
}
export function PriceUpdateModal(props: PriceUpdateModalProps) {
  return (
    <RenderConditional conditional={props.open}>
      <S.Container onClick={props.onClose}>
        <S.ContainerModal>
          <S.Close onClick={props.onClose}>X</S.Close>

          <Icon name="edit" width={30} height={30} color="--neutral-30" />

          <S.Title>{props.title}</S.Title>
          <S.Description>{props.description}</S.Description>
          <S.ContainerButtons>
            <ButtonText
              titleStyle={{ fontSize: '1.4rem' }}
              icon="back-arrow"
              onClick={props.onBack}
            >
              Voltar
            </ButtonText>

            <ButtonText titleStyle={{ fontSize: '1.4rem' }} onClick={props.onClose}>
              Cancelar
            </ButtonText>

            <Button titleStyle={{ fontSize: '1.4rem' }} onClick={props.onSave}>
              Confirmar
            </Button>
          </S.ContainerButtons>
        </S.ContainerModal>
      </S.Container>
    </RenderConditional>
  );
}
