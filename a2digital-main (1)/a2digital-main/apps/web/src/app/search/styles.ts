import styled from 'styled-components';

export const Container = styled.div({
  height: '100vh',
  background: 'var(--white)'
});

export const Header = styled.div({
  position: 'absolute',
  left: '150px',
  top: 0,
  width: 'calc(100vw - 200px)'
});

export const Sidebar = styled.div({
  height: '100vh',
  position: 'absolute',
  left: 0
});

export const Main = styled.main({
  position: 'absolute',
  overflowX: 'hidden',
  left: '150px',
  top: '14rem',
  width: 'calc(100vw - 200px)',
  minWidth: '1100px',
  paddingBottom: '30px',
  '@media(min-height: 1366px)': {
    top: '16rem'
  },
  '@media(min-height: 1766px)': {
    top: '20rem'
  }
});

export const Title = styled.h1({
  fontSize: '32px',
  color: '#EB6209',
  fontWeight: 700
});

export const Subtitle = styled.h2({
  fontSize: '1.6rem',
  color: '#76777B',
  fontWeight: 500,
  lineHeight: 2.5
});

export const FilterContainer = styled.div({
  display: 'flex'
});

export const ContainerTable = styled.div({});

export const TableHeader = styled.div({
  gap: '1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: '2rem 0 1rem'
});

export const HeaderTitle = styled.p({
  fontSize: '4.5rem',
  fontWeight: '400',
  lineHeight: '52px',
  color: 'var(--primary)'
});

export const ContainerInputSearch = styled.div({
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  margin: '0 5px'
});

export const ButtonGroup = styled.div({
  display: 'flex',
  gap: '1rem'
});

export const ContainerActions = styled.div({
  display: 'flex',
  position: 'absolute',
  gap: '1.6rem'
});

export const ActionItem = styled.div({
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.7
  }
});
