import * as S from './styles';

import { Icon } from '@/components/Icon';

interface RadioButtonProps {
  value: boolean;
  color?: string;
}
export function RadioButton(props: RadioButtonProps) {
  const icon = props.value ? 'radio' : 'radio-off';
  const color = props.value ? props.color || '--primary' : '--transparent';

  return (
    <S.Container>
      <Icon name={icon} width={20} height={20} color={color} />
    </S.Container>
  );
}
