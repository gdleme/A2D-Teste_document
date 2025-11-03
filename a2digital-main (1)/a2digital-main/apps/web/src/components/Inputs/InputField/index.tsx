import { InputAdornment } from '@mui/material';
import React from 'react';
import { type Control, Controller, type FieldValues } from 'react-hook-form';

import { TextField } from './styles';

import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import type { IconsType } from '@/schemas/Icons';

interface TextFieldProps {
  label: string;
  error?: string;
  message?: string;
  disabled?: boolean;
  onReset: () => void;
  showIcon?: boolean;
  isChecked?: boolean;
  colorIcon?: string;
  controlName: string;
  placeholder?: string;
  icon?: IconsType;
  style?: React.CSSProperties;
  control: Control<FieldValues>;
  type?: React.HTMLInputTypeAttribute | 'calendar';
  multiline?: boolean;
  borderWidth?: string;
  readOnly?: boolean;
}
export function InputField(props: TextFieldProps) {
  const [focused, setFocused] = React.useState(false);

  return (
    <Controller
      control={props.control}
      name={props.controlName}
      render={({ field }) => (
        <TextField
          sx={{
            ...props.style,
            opacity: props.readOnly ? 0.5 : 1
          }}
          type={props.type}
          label={props.label}
          variant="outlined"
          id="outlined-input"
          error={!!props.error}
          multiline={props.multiline}
          disabled={props.disabled}
          placeholder={props.placeholder}
          onMouseOver={() => (props.readOnly ? setFocused(false) : setFocused(true))}
          onMouseOut={() => setFocused(false)}
          value={field.value ? field.value : ''}
          helperText={props.error || props.message}
          borderwidth={props.borderWidth}
          onChange={(value) => field.onChange(value.target.value)}
          InputProps={{
            readOnly: props.readOnly ? true : undefined,
            endAdornment: (
              <InputAdornment position="end">
                <RenderConditional conditional={props.isChecked}>
                  <Icon
                    width={24}
                    height={24}
                    name="checked"
                    color="--green"
                    className="icon"
                    style={{ opacity: 1 }}
                  />
                </RenderConditional>
                <RenderConditional
                  conditional={
                    (props.showIcon || (focused && !!field.value && !props.error)) &&
                    !props.isChecked
                  }
                >
                  <Icon
                    width={24}
                    height={24}
                    className="icon"
                    onClick={props.onReset}
                    name={props.icon ?? 'clean'}
                    color={props.colorIcon ?? '--neutral-variant-30'}
                    style={{
                      marginRight: !!props.error ? '10px' : 0,
                      opacity: props.disabled ? 0.5 : 1
                    }}
                  />
                </RenderConditional>
                <RenderConditional conditional={!!props.error}>
                  <Icon name="error" width={24} height={24} color="--error" style={{ zIndex: 2 }} />
                </RenderConditional>
              </InputAdornment>
            )
          }}
        />
      )}
    />
  );
}
