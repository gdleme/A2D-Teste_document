import * as S from './styles';

import { ButtonIcon, ButtonText } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';

interface DeleteModalProps {
  name: string;
  open: boolean;
  loading: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  type:
    | 'user'
    | 'users'
    | 'department'
    | 'departments'
    | 'price'
    | 'banner'
    | 'governance'
    | 'governance_document';
}
export function DeleteModal(props: DeleteModalProps) {
  const strings = {
    user: {
      icon: 'profile-color',
      title: 'Confirma a exclusão do usuário?'
    },
    users: {
      icon: 'profile-color',
      title: 'Confirma a exclusão dos usuários selecionados?'
    },
    department: {
      icon: 'folder',
      title: 'Confirma a exclusão da área?'
    },
    departments: {
      icon: 'folder',
      title: 'Confirma a exclusão das áreas selecionadas?'
    },
    price: {
      icon: 'folder',
      title: 'Confirma a exclusão da tabela de preços?'
    },
    banner: {
      icon: 'folder',
      title: 'Confirma a exclusão do banner?'
    },
    governance: {
      icon: 'folder',
      title: 'Confirma a exclusão do governança?'
    },
    governance_document: {
      icon: 'folder',
      title: 'Confirma a exclusão do arquivo?'
    }
  };

  return (
    <S.Container open={props.open} onClose={props.onCancel}>
      <S.Card>
        <Icon name={strings[props.type].icon as any} width={30} height={30} color="--red" />
        <S.Title>{strings[props.type].title}</S.Title>

        <RenderConditional conditional={props.type === 'user'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'department'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'price'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'banner'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'governance'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <S.GroupButton>
          <ButtonText onClick={props.onCancel} style={{ width: 'auto', padding: '1rem 2.4rem' }}>
            Cancelar
          </ButtonText>

          <ButtonIcon
            icon="remove"
            loading={props.loading}
            onClick={props.onSubmit}
            style={{ width: 'auto', padding: '1rem 3rem 1rem 2.4rem' }}
          >
            Excluir
          </ButtonIcon>
        </S.GroupButton>
      </S.Card>
    </S.Container>
  );
}
