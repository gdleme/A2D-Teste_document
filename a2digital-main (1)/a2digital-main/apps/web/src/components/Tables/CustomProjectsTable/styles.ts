import { styled } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import styledComponents from 'styled-components';

export const Table = styled(DataGrid)({
  fontSize: '1.4rem',
  fontWeight: '500',
  borderTop: '3px solid var(--primary)',
  lineHeight: '24px',
  color: 'var(--neutral-30)',
  boxShadow: '0px 1px 1px 0px rgba(0, 0, 0, 0.25)',
  overflow: 'hidden',
  width: '100%',
  '.MuiDataGrid-footerContainer': {
    display: 'none'
  },
  '.MuiDataGrid-cell': {
    padding: '0 16px'
  },
  '.MuiDataGrid-columnHeader': {
    fontSize: '1.6rem',
    fontWeight: '500',
    lineHeight: '24px',
    userSelect: 'none',
    background: '#F2E6E1',
    color: 'var(--neutral-30)',
    outline: 'none',
    padding: '0 16px'
  },
  '.MuiDataGrid-columnHeader:focus': {
    outline: 'none'
  },
  '.MuiDataGrid-columnHeader:focus-within': {
    outline: 'none'
  },
  '.MuiDataGrid-cell:focus': {
    outline: 'none'
  },
  '.MuiDataGrid-columnSeparator': {
    display: 'none'
  },
  '.MuiDataGrid-iconButtonContainer': {
    visibility: 'visible',
    position: 'absolute',
    right: 0,
    width: 'auto !important'
  },
  '.MuiDataGrid-sortIcon': {
    opacity: 'inherit !important'
  }
});

export const Container = styledComponents.div({
  width: '100%'
});

export const ContainerPagination = styledComponents.div({
  width: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2rem',
  margin: '1rem 0',
  userSelect: 'none'
});

export const ButtonPagination = styledComponents.button({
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
  lineHeight: '22px'
});

export const TextPagination = styledComponents.button({
  display: 'inline-flex',
  border: 'none',
  background: 'transparent',
  alignItems: 'center',
  fontSize: '1.8rem',
  fontWeight: '500',
  margin: '-1.6rem'
});

export const PaginationTitle = styledComponents.p({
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
  userSelect: 'none'
});
