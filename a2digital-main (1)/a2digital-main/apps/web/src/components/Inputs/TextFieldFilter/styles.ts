import { Autocomplete as AutocompleteComponent } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Autocomplete = styled(AutocompleteComponent)({
  '&.MuiAutocomplete-root .MuiAutocomplete-endAdornment': {},
  '&.MuiAutocomplete-root .MuiOutlinedInput-root': {
    height: '40px',
    padding: '0 9px !important'
  },
  '&.MuiAutocomplete-root .MuiSvgIcon-root': {
    fontSize: '30px !important',
    color: 'var(--neutral-30)'
  }
});

export const styles = {
  list: {
    sx: {
      maxHeight: 120,
      fontWeight: '400',
      fontSize: '1.6rem',
      fontFamily: 'var(--font-roboto)',
      color: 'var(--surface)',
      background: 'var(--white)'
    }
  }
};
