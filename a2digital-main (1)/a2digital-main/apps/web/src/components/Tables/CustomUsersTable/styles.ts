import { styled } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import styledComponents from 'styled-components';

export const Table = styled(DataGrid)((props) => ({
  fontSize: '1.4rem',
  fontWeight: '400',
  fontFamily: 'var(--font-roboto)',
  lineHeight: '24px',
  color: 'var(--neutral-30)',
  boxShadow: '0px 1px 1px 0px rgba(0, 0, 0, 0.25)',
  overflow: 'hidden',
  borderTop: '3px solid var(--primary)',
  '.MuiDataGrid-footerContainer': {
    display: 'none'
  },
  '.MuiDataGrid-cell': {
    padding: '0 16px',
    '.MuiCheckbox-root': {
      svg: {
        fill: '#6F676C'
      }
    },
    '.MuiCheckbox-root svg': {
      fill: 'var(--primary) !important'
    }
  },

  '.MuiDataGrid-columnHeaders': {
    background: '#F2E6E1 !important',
    '.MuiDataGrid-columnHeader .MuiCheckbox-root svg': {
      fill: 'var(--primary) !important'
    }
  },
  '.MuiDataGrid-columnHeader': {
    width: '100px !important',
    fontSize: '1.6rem',
    fontWeight: '500',
    fontFamily: 'var(--font-roboto)',
    lineHeight: '24px',
    userSelect: 'none',
    background: '#F2E6E1 !important',
    color: 'var(--neutral-30)',
    outline: 'none',
    padding: props.checkboxSelection ? '0 0 0 16px' : '0 16px',
    '.MuiCheckbox-root': {
      fontSize: 50,
      position: 'absolute',
      left: -10,
      svg: {
        fill: '#6F676C'
      }
    }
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
  '.MuiDataGrid-cell--editing': {
    input: {
      height: '50px !important',
      textAlign: 'center !important',
      fontSize: '1.6rem !important',
      fontWeight: '400',
      fontFamily: 'var(--font-roboto)',
      lineHeight: '24px'
    }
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
}));

export const Container = styledComponents.div({
  width: '100%',
  '.background-one': {
    background: 'var(--white)'
  },
  '.background-two': {
    background: 'rgba(255, 248, 245, 0.40)'
  }
});

export const ContainerPagination = styledComponents.div({
  position: 'relative',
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

  fontSize: '1.4rem',
  fontWeight: '500',
  color: 'var(--neutral-30)',
  lineHeight: '22px'
});

export const PaginationTitle = styledComponents.p({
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

export const ContainerButtonAllItems = styledComponents.div({
  position: 'absolute',
  left: 0,
  top: '-8px'
});
