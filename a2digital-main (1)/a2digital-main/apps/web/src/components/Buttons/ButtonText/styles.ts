import styled from 'styled-components';

export const Container = styled.button<{ disabled: boolean }>((props) => ({
  border: '1px solid #D8C2BA',
  boxShadow:
    '1px 1px 1px 0px rgba(118, 119, 123, 0.10), -1px -1px 1px 0px rgba(118, 119, 123, 0.10)',
  display: 'flex',
  height: '4rem',
  borderRadius: '6px',
  gap: '0.8rem',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'transparent',
  padding: '1.2rem 24px 1.2rem 16px',
  '&:hover': !props.disabled && { opacity: '0.7', cursor: 'pointer' },
  p: { color: props.disabled ? 'var(--tertiary)' : 'var(--primary)' }
}));

export const Title = styled.p({
  fontSize: '1.4rem',
  fontWeight: 500,
  lineHeight: '20px'
});
