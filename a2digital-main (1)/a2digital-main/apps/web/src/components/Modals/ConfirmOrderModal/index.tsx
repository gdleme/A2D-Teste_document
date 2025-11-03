'use client';
import { Button, ButtonText, Icon, RenderConditional } from '@/components';
import { TextFieldState } from '@/components/Inputs/InputFieldState';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as S from './styles';

interface ConfirmOrderModalProps {
  open: boolean;
  title: string;
  loading: boolean;
  onBack: () => void;
  onClose: () => void;
  description: string;
  onCancel: () => void;
  onSubmit: () => void;
  type: 'create' | 'send';
  data: { service: string; price: string };
}
export function ConfirmOrderModal(props: Partial<ConfirmOrderModalProps>) {
  const router = useRouter();
  const [price, setPrice] = useState(props.data?.price);
  const [service, setService] = useState(props.data?.service);
  const icon = props.type === 'create' ? 'cart' : 'message';

  useEffect(() => {
    if (props.data) {
      setPrice(props.data.price);
      setService(props.data.service);
    }
  }, [props.data]);

  return (
    <S.Container
      open={props.open}
      onClose={props.onClose}
      aria-labelledby="modal-order-title"
      aria-describedby="modal-order-description"
    >
      <S.ContentModal type={props.type}>
        <Icon name={icon} width={24} height={24} />
        <S.Title>{props.title}</S.Title>
        <S.Description>{props.description}</S.Description>

        <RenderConditional conditional={props.type === 'create'}>
          <S.ContainerTextField>
            <TextFieldState
              label="Serviço"
              value={service}
              onChange={setService}
              style={{ width: '40%' }}
              onReset={() => setService('')}
              placeholder="Nome do serviço selecionado"
            />
            <TextFieldState
              label="Valor"
              value={price}
              onChange={setPrice}
              style={{ width: '25%' }}
              onReset={() => setPrice('')}
              placeholder="Valor total R$"
            />
          </S.ContainerTextField>
        </RenderConditional>

        <S.ContainerButton>
          <ButtonText icon="back-arrow" onClick={props.onBack}>
            Voltar
          </ButtonText>

          <ButtonText onClick={() => router.push('/orders')}>Cancelar</ButtonText>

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
