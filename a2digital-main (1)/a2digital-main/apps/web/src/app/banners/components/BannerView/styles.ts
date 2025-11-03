import styled from 'styled-components';

export const Container = styled.div({
  width: '26.4rem'
});

export const PreviewTitle = styled.p({
  fontSize: '3.6rem',
  fontWeight: 400,
  color: 'var(--primary)'
});

export const PreviewImage = styled.img({
  objectFit: 'contain',
  width: '28.4rem',
  minHeight: '200px',
  marginTop: '2rem',
  background: '#D9D9D9'
});
