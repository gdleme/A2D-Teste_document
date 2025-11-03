import * as Styled from './styles';

interface StatusProps {
  children: string;
  styles?: React.CSSProperties;
  variant: 'primary' | 'disabled' | 'completed' | 'off' | 'secondary';
}
export function Status({ variant, children, styles }: StatusProps) {
  const style = {
    primary: {
      background: '#ECFDF3',
      color: '#037847',
      tintColor: '#14BA6D'
    },
    disabled: {
      background: '#F2F4F7',
      color: '#364254',
      tintColor: '#6C778B'
    },
    completed: {
      background: 'rgba(240, 128, 25, 0.10)',
      color: '#364254',
      tintColor: '#6C778B'
    },
    secondary: {
      background: 'rgb(240, 255, 255)',
      color: '#4682B4',
      tintColor: '#4682B4'
    },
    off: {
      background: 'rgba(176, 18, 18, 0.05)',
      color: '#B01212',
      tintColor: '#BB8887'
    },
    null: {
      background: '#F5F5F5',
      color: '#A0A0A0',
      tintColor: '#C0C0C0'
    }
  };

  return (
    <Styled.Container style={{ background: style[variant].background, ...styles }}>
      <Styled.Circle style={{ background: style[variant].tintColor }} />
      <Styled.Title style={{ color: style[variant].color }}>{children}</Styled.Title>
    </Styled.Container>
  );
}
