import styled from 'styled-components';

export const Container = styled.div({
  height: '100vh',
  background: 'var(--white)'
});

export const Header = styled.div<{ width?: number }>(({ width = 0 }) => ({
  position: 'absolute',
  transition: '0.3s ease-in-out',
  left: `${150 + width}px`,
  top: 0,
  width: `calc(100vw - (200px + ${width}px))`
}));

export const Sidebar = styled.div({
  height: '100vh',
  position: 'absolute',
  left: 0
});

export const Main = styled.main<{ width?: number }>(({ width = 0 }) => ({
  position: 'absolute',
  overflowX: 'hidden',
  left: `${150 + width}px`,
  transition: '0.3s ease-in-out',
  top: '13rem',
  width: `calc(100vw - (200px + ${width}px))`,
  minWidth: '1100px',
  paddingBottom: '30px',
  '@media(min-height: 1366px)': {
    top: '16rem'
  },
  '@media(min-height: 1766px)': {
    top: '20rem'
  }
}));

export const Title = styled.h1({
  fontSize: '32px',
  color: '#EB6209',
  fontWeight: 700
});
