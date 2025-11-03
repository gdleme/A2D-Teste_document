import * as S from './styles';

import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';

interface DeleteSuccessModalProps {
  name: string;
  open: boolean;
  email?: string;
  onClose: () => void;
  type: 'user' | 'users' | 'department' | 'departments' | 'price' | 'banner';
}
export function DeleteSuccessModal(props: DeleteSuccessModalProps) {
  const strings = {
    user: {
      icon: 'profile-color',
      title: 'Usuário excluído com sucesso.'
    },
    users: {
      icon: 'profile-color',
      title: 'Os usuários selecionados foram excluídos com sucesso.'
    },
    department: {
      icon: 'folder',
      title: 'Área excluída com sucesso.'
    },
    departments: {
      icon: 'folder',
      title: 'As áreas selecionadas foram excluídas com sucesso.'
    },
    price: {
      icon: 'folder',
      title: 'Tabela de preços excluída com sucesso'
    },
    banner: {
      icon: 'folder',
      title: 'Banner excluído com sucesso'
    }
  };

  return (
    <S.Container open={props.open} onClose={props.onClose}>
      <S.Card>
        <S.Close onClick={props.onClose}>X</S.Close>

        <Icon width={30} height={30} color="--error" name={strings[props.type].icon as any} />

        <S.Title>{strings[props.type].title}</S.Title>

        <RenderConditional conditional={props.type === 'user'}>
          <S.ContainerInfo>
            <S.UserName>{props.name}</S.UserName>
            <S.UserName>{props.email}</S.UserName>
          </S.ContainerInfo>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'department'}>
          <S.UserName>{props.name}</S.UserName>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'price'}>
          <S.UserName>Tabela: {props.name}</S.UserName>
        </RenderConditional>

        <RenderConditional conditional={props.type === 'banner'}>
          <S.UserName>Banner: {props.name}</S.UserName>
        </RenderConditional>
      </S.Card>
    </S.Container>
  );
}
