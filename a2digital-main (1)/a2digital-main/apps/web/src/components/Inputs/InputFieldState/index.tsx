import { Icon } from '@/components/Icon';
import { RenderConditional } from '@/components/RenderConditional';
import type { IconsType } from '@/schemas/Icons';
import { InputAdornment } from '@mui/material';
import React from 'react';
import { TextField } from '../InputField/styles';

interface TextFieldStateProps {
  label: string;
  error?: string;
  message?: string;
  icon?: IconsType;
  disabled?: boolean;
  showIcon?: boolean;
  onReset: () => void;
  controlName: string;
  value: string;
  placeholder?: string;
  style?: React.CSSProperties;
  onChange?: (value: string) => void;
  type?: React.HTMLInputTypeAttribute;
}
export function TextFieldState(props: Partial<TextFieldStateProps>) {
  const [focused, setFocused] = React.useState(false);

  return (
    <TextField
      sx={props.style}
      type={props.type}
      label={props.label}
      variant="outlined"
      id="outlined-input"
      error={!!props.error}
      disabled={props.disabled}
      placeholder={props.placeholder}
      onMouseOver={() => setFocused(true)}
      onMouseOut={() => setFocused(false)}
      value={props.value}
      helperText={props.error || props.message}
      onChange={(value) => props.onChange && props.onChange(value.target.value)}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <RenderConditional
              conditional={props.showIcon || (focused && !!props.value && !props.error)}
            >
              <Icon
                width={24}
                height={24}
                className="icon"
                onClick={props.onReset}
                name={props.icon ?? 'clean'}
                color="--neutral-variant-30"
                style={{
                  marginRight: !!props.error ? '10px' : 0,
                  opacity: props.disabled ? 0.5 : 1
                }}
              />
            </RenderConditional>
            <RenderConditional conditional={!!props.error}>
              <Icon name="error" width={24} height={24} color="--error" />
            </RenderConditional>
          </InputAdornment>
        )
      }}
    />
  );
}
