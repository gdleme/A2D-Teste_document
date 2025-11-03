import { ButtonIcon, ButtonText, Icon, RenderConditional } from '@/components';
import React from 'react';

import * as S from './styles';

interface BannerModalProps {
  open: boolean;
  title: string;
  loading?: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  type: 'success' | 'error' | 'delete';
}
export function BannerModal(props: BannerModalProps) {
  return (
    <S.Container open={props.open} onClose={props.onClose}>
      <S.Card type={props.type}>
        <S.Button onClick={props.onClose}>X</S.Button>
        <Icon
          name="banner"
          width={24}
          height={24}
          color={props.type === 'success' ? '--green' : '--error'}
        />
        <S.Title>{props.title}</S.Title>

        <RenderConditional conditional={props.type === 'delete'}>
          <S.GroupButton>
            <ButtonText onClick={props.onClose} style={{ padding: '0 2.4rem 0 1.6rem' }}>
              Cancelar
            </ButtonText>

            <ButtonIcon
              icon="remove"
              loading={props.loading}
              onClick={props.onSubmit}
              style={{ padding: '0 2.4rem 0 1.6rem' }}
            >
              Excuir
            </ButtonIcon>
          </S.GroupButton>
        </RenderConditional>
      </S.Card>
    </S.Container>
  );
}
