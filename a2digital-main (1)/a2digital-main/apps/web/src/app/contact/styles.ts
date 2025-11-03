import styled from 'styled-components';

export const Container = styled.div({
  height: '100vh',
  display: 'grid',
  overflowY: 'hidden',
  gap: '2rem 5.6rem',
  background: 'var(--white)',
  gridTemplateRows: '12rem auto auto',
  gridTemplateColumns: '10rem auto 12rem',
  gridTemplateAreas: "'sidebar header' 'sidebar main' 'sidebar main'"
});

export const Header = styled.div({
  gridArea: 'header',
  zIndex: 1
});

export const SideBar = styled.div({
  gridArea: 'sidebar'
});

export const Main = styled.div({
  gridArea: 'main'
});

export const Title = styled.p({
  fontSize: '3.6rem',
  fontWeight: '600',
  lineHeight: '64px',
  color: 'var(--primary)',
  marginBottom: '5vh'
});

export const Description = styled.p({
  fontSize: '1.6rem',
  fontWeight: '700',
  color: '#747474',
  marginBottom: '5vh'
});

export const Content = styled.div({
  display: 'flex'
});

export const MainLeft = styled.div({
  flex: 2,
  display: 'flex',
  flexDirection: 'column',
  gap: '5vh'
});

export const MainRight = styled.div({
  flex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end'
});

export const ContactTitle = styled.div({
  fontSize: '1.8rem',
  fontWeight: '700',
  color: 'var(--black)'
});

export const ContactDescription = styled.div({
  fontSize: '1.6rem',
  fontWeight: '400',
  color: 'var(--black)'
});

export const ContainerImage = styled.div({
  position: 'absolute',
  width: '40vw',
  height: 'calc(100vh + 2rem)',
  overflow: 'hidden',
  right: 0,
  padding: '0 20rem 0 0',
  top: '-3rem'
});

export const ContainerDescription = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
  borderRadius: '6px',
  borderLeft: '4px solid  #EB6209',
  padding: '10px'
});

export const Message = styled.p({
  fontSize: '1.4rem',
  fontWeight: '400',
  color: 'var(--black)',
  lineHeight: '20px'
});

export const Button = styled.button({
  width: '35%',
  padding: '10px',
  fontSize: '1.4rem',
  fontWeight: '500',
  color: 'var(--white)',
  lineHeight: '20px',

  background: 'var(--primary)',
  border: 'none',
  borderRadius: '4px',

  cursor: 'pointer',

  '&:hover': {
    opacity: 0.7
  }
});
