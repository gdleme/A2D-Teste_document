import styled from 'styled-components';

export const Container = styled.div({
  borderTop: '3px solid var(--primary)'
});

export const ContainerTable = styled.div({
  boxShadow: 'rgba(0, 0, 0, 0.25) 0px 1px 3px 0px',
  overflow: 'hidden',
  border: '1px solid rgba(224, 224, 224, 1)'
});

export const ContainerHeader = styled.div({
  display: 'flex',
  gap: '1.6rem',
  height: '5.6rem',
  background: '#F2E6E1'
});

export const HeaderItem = styled.div<{ align: string }>((props) => ({
  display: 'flex',
  gap: '1.6rem',
  alignItems: 'center',
  paddingLeft: props.align ? 0 : '1.6rem',
  justifyContent: props.align ?? 'space-between',
  cursor: 'pointer',
  position: 'relative',
  svg: {
    position: 'absolute',
    right: '-1.6rem',
    background: '#F2E6E1'
  }
}));

export const HeaderItemTitle = styled.p({
  fontSize: '1.6rem',
  fontWeight: '400 !important',
  lineHeight: '24px',
  userSelect: 'none',
  color: 'var(--neutral-30)',
  display: 'flex'
});

export const ContainerBody = styled.div({
  ':hover': {
    background: 'rgba(255, 255, 255, 0.38)'
  }
});

export const BodyItem = styled.div<{ index: number }>((props) => ({
  display: 'flex',
  gap: '1.6rem',
  borderBottom: '1px solid rgba(224, 224, 224, 1)',
  background: props.index % 2 === 0 ? '#FFFFFF' : 'rgba(255, 248, 245, 0.40)'
}));

export const BodyColumnItem = styled.div<{ align: string }>((props) => ({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  padding: props.align ? '1.3rem 0' : '1.3rem 0 1.3rem 1.6rem',

  textAlign: props.align === 'center' ? 'center' : 'start',
  fontSize: '1.4rem',
  fontWeight: '400',
  lineHeight: '24px',
  color: 'var(--neutral-30)'
}));

export const ContainerLoading = styled.div({
  height: '6rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

export const Title = styled.p({
  height: '6rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  fontSize: '1.4rem',
  fontWeight: '400',
  lineHeight: '24px',
  color: 'var(--neutral-30)'
});

export const ContainerPagination = styled.div({
  position: 'relative',
  width: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2rem',
  margin: '2rem 0',
  userSelect: 'none'
});

export const ButtonPagination = styled.button({
  display: 'inline-flex',
  border: 'none',
  background: 'transparent',
  alignItems: 'center',
  gap: 'rem',
  outline: 'none',
  cursor: 'pointer',
  '&:hover': { opacity: 0.7 },

  fontSize: '1.4rem',
  fontWeight: '500',
  color: 'var(--neutral-30)',
  lineHeight: '22px'
});

export const PaginationTitle = styled.p({
  color: 'var(--neutral-30)',
  fontSize: '1.4rem',
  fontWeight: '500',
  lineHeight: '22px',

  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '3.5rem',
  height: '3.5rem',
  background: '#F2E6E1',
  borderRadius: '50%',
  userSelect: 'none'
});

export const ContainerButtonAll = styled.div({
  position: 'absolute',
  left: 0,
  top: '-8px'
});

export const ContainerCheckbox = styled.div({
  width: '50px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: '-32px',
  input: {
    width: '16px',
    height: '16px'
  }
});
