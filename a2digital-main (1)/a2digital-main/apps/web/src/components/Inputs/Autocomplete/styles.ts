import { Autocomplete } from '@mui/material';
import { styled } from '@mui/material/styles';
import styles from 'styled-components';

export const Container = styled(Autocomplete)((props) => ({
  '.MuiFormLabel-root': {
    fontFamily: 'var(--font-roboto)',
    fontSize: 14,
    marginTop: props.value ? 2 : -2,
    color: '#667085'
  },

  '&.MuiAutocomplete-root .MuiOutlinedInput-root': {
    minHeight: 44,
    padding: '0 9px',
    background: 'white !important',
    borderRadius: 8,
    color: 'black',
    fontFamily: 'var(--font-roboto)',
    fontSize: '14px !important',
    fontStyle: 'normal',
    fontWeight: '500 !important',
    lineHeight: '20px',
    '&:hover .MuiOutlinedInput-notchedOutline': {
      border: '2px solid var(--primary) !important'
    },
    '& input::placeholder': {
      color: '#aaaaaa',
      opacity: 1
    }
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: 'var(--primary) !important'
  },
  '&.MuiAutocomplete-root .MuiOutlinedInput-notchedOutline': {
    border: '2px solid #d0d5dd',
    '&:hover': {
      border: '2px solid var(--primary) !important'
    },
    '&.Mui-focused': {
      border: '2px solid var(--primary) !important'
    }
  },
  '&.MuiAutocomplete-root .MuiSvgIcon-root': {
    fontSize: '30px !important'
  },
  '&.MuiAutocomplete-root .MuiButtonBase-root': {
    '&.MuiAutocomplete-clearIndicator': {
      svg: {
        fontSize: '20px !important'
      }
    }
  },
  '& .MuiFormLabel-root.Mui-focused': {
    color: 'var(--primary) !important',
    marginTop: 1.6
  },
  '.MuiChip-label': {
    color: 'black',
    fontFamily: 'var(--font-roboto)',
    fontSize: '12px !important',
    fontStyle: 'normal',
    fontWeight: '400 !important',
    lineHeight: '20px'
  },
  '.MuiChip-root .MuiChip-deleteIcon': {
    fontSize: '15px !important',
    fill: '#aaaaaa !important'
  }
}));

export const OptionItem = styles.li({
  color: 'black',
  fontSize: '12px',
  fontFamily: 'var(--font-roboto)',
  fontWeight: '400',
  padding: '9px'
});
