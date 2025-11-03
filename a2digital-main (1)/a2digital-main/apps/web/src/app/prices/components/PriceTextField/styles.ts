import { styled } from '@mui/material';
import TextField from '@mui/material/TextField';

export const CssTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    height: '4.4rem',
    background: '#F2E6E1',
    fontSize: '1.6rem',
    fontWeight: '500',
    color: 'var(--neutral-30)',
    fontFamily: 'var(--font-roboto)',
    padding: '0 1rem 2px',
    '& fieldset': {
      border: 'none'
    },
    '& input::placeholder': {
      fontSize: '1.6rem',
      fontWeight: '500',
      color: 'var(--neutral-30)',
      opacity: 1,
      fontFamily: 'var(--font-roboto)'
    }
  },
  '& .MuiSvgIcon-root': {
    color: 'var(--neutrall-30)',
    width: 28,
    height: 28
  }
});

export const styles = {
  list: {
    sx: {
      maxHeight: 120,
      fontWeight: '400',
      fontSize: '1.6rem',
      color: 'var(--surface)',
      background: '#F2E6E1 !important',
      fontFamily: 'var(--font-roboto)'
    }
  }
};
