import styled from 'styled-components';

export const Container = styled.form({
  width: '288px',
  height: '16px',
  borderRadius: '6px',
  display: 'flex',
  padding: '20px',
  gap: '4px',
  alignItems: 'center',
  boxShadow: '0px 1px 2px 0px #D9D9D9',
  position: 'relative',
  background: '#FFF8F5',
  overflow: 'hidden'
});

export const TextInput = styled.input({
  flex: 1,
  border: 'none',
  outline: 'none',
  fontSize: '1.6rem',
  color: 'var(--neutral-30)',
  fontWeight: '400',
  padding: '0 8px',
  background: '#FFF8F5'
});

export const ContainerSearch = styled.div({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#FFF8F5',
  ':hover': { opacity: 0.7, cursor: 'pointer' }
});

export const PlaceHolder = styled.p({
  position: 'absolute',
  top: '1.6rem',
  right: '6rem',
  fontSize: '1.6rem',
  color: '#76777B',
  fontWeight: '400'
});
