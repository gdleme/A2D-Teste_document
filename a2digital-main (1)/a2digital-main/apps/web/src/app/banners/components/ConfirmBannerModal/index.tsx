'use client';
import { Button, ButtonText, Icon } from '@/components';
import { useRouter } from 'next/navigation';
import * as S from './styles';

interface ConfirmBannerModalProps {
  open: boolean;
  title: string;
  buttonConfirmTitle?: string;
  loading: boolean;
  onBack: () => void;
  onClose: () => void;
  description: string;
  onCancel: () => void;
  onSubmit: () => void;
  type: 'remove' | 'send';
  data: { service: string; price: string };
}
export function ConfirmBannerModal(props: Partial<ConfirmBannerModalProps>) {
  const router = useRouter();
  const icon = props.type === 'remove' ? 'remove' : 'message';

  return (
    <S.Container
      open={props.open}
      onClose={props.onClose}
      aria-labelledby="modal-banner-title"
      aria-describedby="modal-banner-description"
    >
      <S.ContentModal type={props.type}>
        <Icon name={icon} width={24} height={24} />
        <S.Title>{props.title}</S.Title>
        <S.Description>{props.description}</S.Description>

        <S.ContainerButton>
          <ButtonText icon="back-arrow" onClick={props.onBack}>
            Voltar
          </ButtonText>

          <ButtonText onClick={props.onCancel}>Cancelar</ButtonText>

          <Button
            loading={props.loading}
            onClick={props.onSubmit}
            titleStyle={{ fontSize: '1.4rem' }}
          >
            Confirmar
          </Button>
        </S.ContainerButton>
      </S.ContentModal>
    </S.Container>
  );
}
