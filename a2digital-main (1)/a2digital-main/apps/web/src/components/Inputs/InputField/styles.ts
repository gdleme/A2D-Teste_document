import { TextField as TextFieldComponent } from '@mui/material';
import { styled } from '@mui/material/styles';

export const TextField = styled(TextFieldComponent)<{ borderwidth?: string }>(
  ({ borderwidth }) => ({
    '& label': {
      color: 'var(--neutral-variant-30)',
      paddingRight: '10px !important',
      background: 'var(--white)',
      paddingLeft: '5px !important',
      fontSize: '1.6rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400'
    },
    '& p.Mui-error': {
      color: 'var(--error)',
      fontSize: '1.4rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400'
    },
    '& p': {
      color: 'var(--neutral-variant-30)',
      fontSize: '1.4rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400'
    },
    '& label.Mui-focused': {
      color: 'var(--primary)',
      fontSize: '1.6rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400'
    },
    '& input': {
      color: 'var(--surface)',
      fontSize: '1.6rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400'
    },

    '& textarea': {
      color: 'var(--surface)',
      fontSize: '1.6rem',
      fontFamily: 'var(--font-roboto)',
      fontWeight: '400',
      lineHeight: 1.5
    },
    '& .MuiOutlinedInput-root': {
      borderRadius: '4px',
      minHeight: '5.6rem',
      '& fieldset': {
        border: `${borderwidth || '2px'} solid var(--neutral-variant-30, --outline)`
      },
      '&:hover fieldset': {
        border: `${borderwidth || '2px'} solid var(--surface, --neutral-variant-30)`
      },
      '&.Mui-focused fieldset': {
        border: `${borderwidth || '2px'} solid var(--primary)`
      },
      '&:disabled': {
        border: `${borderwidth || '2px'} solid var(--disabled-10)`
      },
      '&.Mui-error fieldset': {
        border: `${borderwidth || '2px'} solid var(--error)`
      }
    },
    '.icon': {
      cursor: 'pointer',
      '&:hover': {
        opacity: 0.7
      }
    }
  })
);
