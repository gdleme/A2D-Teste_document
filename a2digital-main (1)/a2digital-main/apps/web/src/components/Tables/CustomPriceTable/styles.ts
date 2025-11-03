import styled from 'styled-components';

export const Container = styled.div({
  '.background-one': {
    background: 'var(--white)'
  },
  '.background-two': {
    background: 'rgba(255, 248, 245, 0.40)'
  },
  '& .MuiDataGrid-root .MuiDataGrid-row': {
    minHeight: '5rem !important'
  }
});

export const ContainerPagination = styled.div({
  width: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2rem',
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

  fontSize: '1.8rem',
  fontWeight: '500',
  color: 'var(--neutral-30)',
  lineHeight: '22px',
  marginTop: '1rem'
});

export const PaginationTitle = styled.p({
  color: 'var(--neutral-30)',
  fontSize: '1.8rem',
  fontWeight: '500',
  lineHeight: '22px',

  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '4.5rem',
  height: '4.5rem',
  background: '#F2E6E1',
  borderRadius: '50%',
  userSelect: 'none',
  marginTop: '1rem'
});
