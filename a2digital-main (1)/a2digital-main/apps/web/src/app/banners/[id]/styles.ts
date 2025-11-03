import styled from 'styled-components';

export const Container = styled.div({
  height: '100vh',
  display: 'grid',
  gap: '2rem 5.6rem',
  overflowX: 'hidden',
  background: 'var(--white)',
  gridTemplateRows: '12rem auto auto',
  gridTemplateColumns: '10rem auto 12rem',
  padding: '0 3vw 0 0',
  gridTemplateAreas: "'sidebar header' 'sidebar main' 'sidebar main'"
});

export const Header = styled.div({
  gridArea: 'header',
  '@media(max-width: 788px)': {
    padding: '0 3rem 0 0'
  }
});

export const SiderBar = styled.div({ gridArea: 'sidebar', height: '715px' });

export const Main = styled.main({
  gridArea: 'main',
  '@media(max-width: 788px)': {
    padding: '0 3rem 0'
  },
  margin: '0 0 2rem'
});

export const HeaderTitle = styled.p({
  fontSize: '4.5rem',
  fontWeight: '400',
  lineHeight: '52px',
  color: 'var(--primary)'
});

export const ContainerForm = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem'
});

export const Content = styled.div({
  margin: '4rem 0',
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between'
});
