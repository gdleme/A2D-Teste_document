import { TextField } from '@mui/material';

import * as Styled from './styles';

import './styles.css';

interface AutocompleteChipProps {
  label?: string;
  value?: string[];
  disabled?: boolean;
  placeholder?: string;
  disableClearable?: boolean;
  onChange?: (value: string[]) => void;
}
export function AutocompleteChip({
  placeholder,
  disableClearable,
  onChange,
  value = [],
  label,
  disabled
}: AutocompleteChipProps) {
  return (
    <Styled.Container
      options={[]}
      value={value}
      multiple={true}
      freeSolo={true}
      disabled={disabled}
      disableClearable={disableClearable}
      onChange={(_, newValue) => onChange(newValue as string[])}
      renderInput={(params) => <TextField label={label} placeholder={placeholder} {...params} />}
    />
  );
}
