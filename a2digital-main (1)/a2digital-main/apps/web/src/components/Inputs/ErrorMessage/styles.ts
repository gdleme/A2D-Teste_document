import styled from 'styled-components';

export const Message = styled.p<{ color: string }>((props) => ({
  fontSize: '1.4rem',
  fontWeight: '400',
  lineHeight: '16px',
  margin: '4px 0 0 1.6rem',
  color: props.color || 'var(--neutral-22)'
}));
