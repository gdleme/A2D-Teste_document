import { Popper, TextField } from '@mui/material';

import * as Styled from './styles';
import './styles.css';

export interface AutocompleteOptionProps {
  id: string;
  title?: string;
  name?: string;
}
interface AutocompleteProps {
  label?: string;
  multiple?: boolean;
  sortable?: boolean;
  disabled?: boolean;
  placeholder?: string;
  hasNotTags?: boolean;
  options: AutocompleteOptionProps[];
  value?: AutocompleteOptionProps | null;
  onChange: (value: AutocompleteOptionProps) => void;
}
export function Autocomplete({
  placeholder,
  options = [],
  onChange,
  value,
  multiple,
  sortable,
  label,
  disabled,
  hasNotTags
}: AutocompleteProps) {
  const processedData = !sortable
    ? options
    : [...options].sort((a, b) => {
        if (a.title || b.title) {
          return a.title.localeCompare(b.title);
        }

        return a.name.localeCompare(b.name);
      });

  if (hasNotTags) {
    return (
      <Styled.Container
        value={value}
        multiple={true}
        disabled={disabled}
        options={processedData}
        PopperComponent={(props) => (
          <Popper
            {...props}
            modifiers={[{ name: 'width', enabled: true, options: { width: 10 } }]}
          />
        )}
        onChange={(_, value) => onChange(value as AutocompleteOptionProps)}
        getOptionLabel={(option: AutocompleteOptionProps) => option.title || option.name || ''}
        isOptionEqualToValue={(option: AutocompleteOptionProps, value: AutocompleteOptionProps) =>
          option.id === value.id
        }
        renderOption={(params, option: AutocompleteOptionProps) => (
          <Styled.OptionItem {...params} key={option.id}>
            {option.title ?? option.name}
          </Styled.OptionItem>
        )}
        renderTags={() => null}
        renderInput={(params) => {
          const selected = Array.isArray(value) ? value : value ? [value] : [];
          const displayText = selected.length === 0 ? '' : `${selected.length} itens selecionados`;

          return (
            <TextField
              {...params}
              label={label}
              placeholder={placeholder}
              inputProps={{ ...params.inputProps, value: displayText }}
            />
          );
        }}
      />
    );
  }

  return (
    <Styled.Container
      value={value}
      multiple={multiple}
      disabled={disabled}
      options={processedData}
      PopperComponent={(props) => (
        <Popper {...props} modifiers={[{ name: 'width', enabled: true, options: { width: 10 } }]} />
      )}
      onChange={(_, value) => onChange(value as AutocompleteOptionProps)}
      getOptionLabel={(option: AutocompleteOptionProps) => option.title || option.name || ''}
      isOptionEqualToValue={(option: AutocompleteOptionProps, value: AutocompleteOptionProps) =>
        option.id === value.id
      }
      renderOption={(params, option: AutocompleteOptionProps) => (
        <Styled.OptionItem {...params} key={option.id}>
          {option.title ?? option.name}
        </Styled.OptionItem>
      )}
      renderInput={(params) => <TextField label={label} placeholder={placeholder} {...params} />}
    />
  );
}
