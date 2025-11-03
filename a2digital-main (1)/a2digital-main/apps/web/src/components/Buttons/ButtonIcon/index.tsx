import * as S from './styles';

import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';
import type { IconsType } from '@/schemas/Icons';

interface ButtonIconProps {
  children: string;
  icon?: IconsType;
  loading?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  style?: React.CSSProperties;
  titleStyle?: React.CSSProperties;
  iconStyle?: React.CSSProperties;
  iconColor?: string;
}

export function ButtonIcon(props: ButtonIconProps) {
  const iconColor = props.disabled ? '--tertiary' : '--white';

  return (
    <S.Container
      className={props.className}
      style={props.style}
      disabled={props.disabled}
      onClick={props.loading ? () => {} : props.onClick}
    >
      <RenderConditional conditional={!props.loading}>
        <Icon
          style={props.iconStyle}
          name={props.icon || 'add'}
          width={18}
          height={18}
          color={props.iconColor ? props.iconColor : iconColor}
        />
        <S.Title style={props.titleStyle}>{props.children}</S.Title>
      </RenderConditional>

      <RenderConditional conditional={props.loading}>
        <CustomSpinner />
      </RenderConditional>
    </S.Container>
  );
}
