import styled from 'styled-components';

export const Container = styled.div({
  display: 'flex',
  alignItems: 'center',
  minHeight: '2.2rem',
  marginBottom: '3px',
  gap: '0.7rem',
  borderRadius: '4px',
  padding: '0.4rem 0.7rem',
  border: '0.5px solid var(--tertiary,--neutral-30)',
  '&:hover': {
    border: '0.5px solid var(--primary)',
    opacity: 0.7
  }
});

export const Title = styled.p({
  fontSize: '1.2rem',
  fontWeight: '500',
  lineHeight: '16px',
  color: 'var(--neutral-30)'
});

export const ButtonClean = styled.button({
  border: 'none',
  background: 'transparent',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer'
});
