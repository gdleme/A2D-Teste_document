import * as S from './styles';

import { RenderConditional } from '@/components/RenderConditional';
import { CustomSpinner } from '@/components/Spinner';

interface ButtonProps {
  children: string | JSX.Element;
  loading?: boolean;
  disabled?: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  titleStyle?: React.CSSProperties;
}
export function Button(props: ButtonProps) {
  return (
    <S.Container style={props.style} onClick={props.onClick} disabled={props.disabled}>
      <RenderConditional conditional={!props.loading}>
        <S.Title style={props.titleStyle}>{props.children}</S.Title>
      </RenderConditional>

      <RenderConditional conditional={props.loading}>
        <CustomSpinner />
      </RenderConditional>
    </S.Container>
  );
}
