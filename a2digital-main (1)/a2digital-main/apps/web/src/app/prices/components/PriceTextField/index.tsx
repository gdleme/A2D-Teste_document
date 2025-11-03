import { Autocomplete, type SxProps, type Theme } from '@mui/material';
import type React from 'react';
import { CssTextField, styles } from './styles';

type Option = { id: string; label: string };

interface PriceTextFieldProps {
  value: Option;
  options: Option[];
  sx?: SxProps<Theme>;
  placeholder?: string;
  onChange: (value: Option) => void;
  type?: React.HTMLInputTypeAttribute | 'dateMask';
}

export function PriceTextField(props: PriceTextFieldProps) {
  return (
    <Autocomplete
      fullWidth={true}
      disablePortal={true}
      disableClearable={true}
      options={props.options}
      sx={{
        ...props.sx,
        '& .MuiAutocomplete-listbox': styles.list.sx
      }}
      onChange={(_taget, newValue) => {
        if (newValue && typeof newValue === 'object' && 'id' in newValue && 'label' in newValue) {
          props.onChange(newValue as Option);
        }
      }}
      isOptionEqualToValue={(option: Option, value: Option) => option.id === value.id}
      renderInput={(params) => (
        <CssTextField {...params} variant="outlined" placeholder={props.placeholder} />
      )}
    />
  );
}
