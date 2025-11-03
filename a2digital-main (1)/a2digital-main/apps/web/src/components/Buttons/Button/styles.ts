import styled from 'styled-components';

export const Container = styled.button<{ disabled: boolean }>((props) => ({
  border: 'none',
  display: 'flex',
  height: '4rem',
  borderRadius: '6px',
  alignItems: 'center',
  justifyContent: 'center',
  p: { color: props.disabled ? 'var(--tertiary)' : 'var(--white)' },
  '&:hover': !props.disabled && { opacity: '0.7', cursor: 'pointer' },
  background: props.disabled ? 'var(--disabled-10)' : 'var(--primary)'
}));

export const Title = styled.p({
  fontSize: '1.4rem',
  fontWeight: 500,
  lineHeight: '20px',
  padding: '1.2rem 2.5rem'
});
