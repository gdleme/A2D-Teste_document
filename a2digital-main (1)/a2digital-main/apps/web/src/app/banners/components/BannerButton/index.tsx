import { ButtonIcon, ButtonText, RenderConditional } from '@/components';
import React from 'react';
import * as S from './styles';

interface BannerButtonProps {
  loading: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  onDelete?: () => void;
  type: 'create' | 'update';
}
export function BannerButton(props: BannerButtonProps) {
  return (
    <S.Container style={{ gap: props.type === 'create' ? '15rem' : '4rem' }}>
      <ButtonText onClick={props.onCancel} style={{ padding: '0 3rem' }}>
        Cancelar
      </ButtonText>

      <RenderConditional conditional={props.type === 'update'}>
        <ButtonText onClick={props.onDelete} style={{ padding: '0 3rem' }}>
          Excluir
        </ButtonText>
      </RenderConditional>
      <ButtonIcon
        icon="send"
        loading={props.loading}
        style={{ padding: '0 2.4rem', minWidth: '15rem' }}
        onClick={props.loading ? () => {} : props.onSubmit}
      >
        Salvar
      </ButtonIcon>
    </S.Container>
  );
}
