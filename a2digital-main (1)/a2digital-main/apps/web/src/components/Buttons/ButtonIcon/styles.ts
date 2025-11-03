import styled from 'styled-components';

export const Container = styled.button<{ disabled: boolean }>((props) => ({
  display: 'flex',
  width: '15rem',
  height: '4rem',
  border: 'none',
  borderRadius: '6px',
  gap: '0.8rem',
  alignItems: 'center',
  justifyContent: 'center',
  background: props.disabled ? 'var(--disabled-90)' : 'var(--primary)',
  '&:hover': !props.disabled && { opacity: '0.7', cursor: 'pointer' },
  p: { color: props.disabled ? 'var(--tertiary)' : 'var(--white)' }
}));

export const Title = styled.p({
  fontSize: '1.6rem',
  fontWeight: 500,
  lineHeight: '20px'
});
