import { Autocomplete, TextField } from '@mui/material';
import './styles.css';
import { RenderConditional } from '@/components/RenderConditional';
import { useState } from 'react';

type AutocompleteListProps = {
  isDelete?: boolean;
  placeholder?: string;
  options: any & { id: string }[];
  onChange: (value: any & { id: string }) => void;
};

export function AutocompleteList({
  options = [],
  onChange,
  placeholder,
  isDelete = true
}: AutocompleteListProps) {
  const [open, setOpen] = useState(false);

  function handleChange(value: any & { id: string }) {
    onChange(value);
    setOpen(false);
  }

  return (
    <Autocomplete
      open={open}
      options={options}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      getOptionLabel={(option: any) => option.title || option.name || ''}
      renderInput={(params) => <TextField {...params} placeholder={placeholder} />}
      isOptionEqualToValue={(option: any, value: any) => option.id === value.id}
      renderOption={(props, option) => (
        <li {...props} key={option.id} className="autocomplete-list-items" onClick={() => {}}>
          <p className="autocomplete-list-items-title">{option.title ?? option.name}</p>{' '}
          <RenderConditional conditional={isDelete}>
            <p className="autocomplete-list-items-close" onClick={() => handleChange(option)}>
              X
            </p>
          </RenderConditional>
        </li>
      )}
    />
  );
}
