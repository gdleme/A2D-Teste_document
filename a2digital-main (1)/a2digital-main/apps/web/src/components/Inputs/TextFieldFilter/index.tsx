import type { CSSProperties } from 'react';
import { type Control, Controller, type FieldValues } from 'react-hook-form';

import { TextField } from '../InputField/styles';
import { Autocomplete, styles } from './styles';

import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import type { SxProps, Theme } from '@mui/material';

interface Option {
  id: string;
  label: string;
}

interface TextFieldFilterProps {
  label: string;
  error?: string;
  message?: string;
  sx?: SxProps<Theme>;
  isChecked?: boolean;
  options: Option[];
  disabled?: boolean;
  multiple?: boolean;
  controlName: string;
  placeholder?: string;
  style?: CSSProperties;
  control?: Control<FieldValues>;
  fullWidth?: boolean;
  borderWidth?: string;
}

export function TextFieldFilter(props: TextFieldFilterProps) {
  const { options = [] } = props;

  return (
    <Controller
      name={props.controlName}
      control={props.control}
      render={({ field }) => (
        <div style={{ position: 'relative' }}>
          <Autocomplete
            fullWidth={props.fullWidth === undefined ? true : props.fullWidth}
            sx={{
              ...props.sx,
              '& .MuiAutocomplete-listbox': styles.list.sx
            }}
            options={options}
            multiple={props.multiple}
            disabled={props.disabled}
            onChange={(_, newValue) => field.onChange(newValue)}
            clearIcon={<Icon name="clean" width={20} height={20} color="--neutral-30" />}
            value={!props.multiple ? field.value : field.value?.length > 0 ? field.value : []}
            isOptionEqualToValue={(option: Option, value: Option) => option.id === value.id}
            renderTags={(value, getTagProps) =>
              value.map((option: Option, index) => (
                <Chip
                  key={option.id}
                  style={{ marginRight: '1rem' }}
                  onClick={() => getTagProps({ index }).onDelete({})}
                >
                  {option.label}
                </Chip>
              ))
            }
            renderOption={(props, option: Option) => (
              <li {...props} key={option.id}>
                {option.label}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                borderwidth={props.borderWidth}
                label={props.label}
                error={!!props.error}
                placeholder={props.placeholder}
                helperText={props.error || props.message}
                style={props.style}
              />
            )}
          />
          <RenderConditional conditional={props.isChecked}>
            <div
              style={{
                width: 20,
                cursor: 'pointer',
                height: 20,
                zIndex: 111111,
                background: 'white',
                position: 'absolute',
                right: 10,
                top: 15
              }}
            >
              <Icon width={24} height={24} name="checked" color="--green" />
            </div>
          </RenderConditional>
        </div>
      )}
    />
  );
}
