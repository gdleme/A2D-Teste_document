import * as S from './styles';

import { Icon, RenderConditional } from '@/components';
import type { IconsType } from '@/schemas/Icons';

interface ButtonTextProps {
  icon?: IconsType;
  children: string;
  disabled?: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  titleStyle?: React.CSSProperties;
}
export function ButtonText(props: ButtonTextProps) {
  const iconColor = props.disabled ? '--tertiary' : '--primary';

  return (
    <S.Container style={props.style} onClick={props.onClick} disabled={props.disabled}>
      <RenderConditional conditional={!!props.icon}>
        <Icon width={18} height={18} color={iconColor} name={props.icon || 'add'} />
      </RenderConditional>

      <S.Title style={props.titleStyle}>{props.children}</S.Title>
    </S.Container>
  );
}
