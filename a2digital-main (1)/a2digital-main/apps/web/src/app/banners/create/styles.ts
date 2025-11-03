import styled from 'styled-components';

export const ContainerMain = styled.main({});

export const Content = styled.div({
  margin: '0 0 4rem 0',
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between'
});

export const HeaderTitle = styled.p({
  fontSize: '4.5rem',
  fontWeight: '400',
  lineHeight: '52px',
  color: 'var(--primary)',
  paddingLeft: '1rem'
});

export const ContainerForm = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem'
});

export const ContainerPermanetBanner = styled.div({
  display: 'flex',
  gap: '2rem',
  cursor: 'pointer',
  width: '40rem',
  userSelect: 'none',
  '&:hover': {
    opacity: 0.7
  }
});

export const PermanentTitle = styled.p({
  fontSize: '1.6rem',
  fontWeight: 400,
  lineHeight: '24px',
  color: 'var(--black)'
});

export const PermanentDescription = styled.p({
  fontSize: '1.2rem',
  fontWeight: 400,
  lineHeight: '24px',
  color: 'var(--black)'
});

export const UploadFile = styled.input({
  display: 'none'
});
