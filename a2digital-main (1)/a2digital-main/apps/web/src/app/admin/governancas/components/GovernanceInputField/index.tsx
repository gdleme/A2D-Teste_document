import React, { useState } from 'react';

import * as Styled from './styles';

import { Icon, RenderConditional } from '@/components';

interface GovernanceTextFieldProps {
  label: string;
  value?: string;
  height?: number;
  disabled?: boolean;
  maxLength?: number;
  labelColor?: string;
  onClick?: () => void;
  containerClassName?: string;
  type?: React.HTMLInputTypeAttribute;
  containerStyles?: React.CSSProperties;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export function GovernanceTextField(props: GovernanceTextFieldProps) {
  const { height = 50 } = props;
  const [focused, setFocused] = useState(false);
  const [hover, setHover] = React.useState(false);

  const value = { 40: 10, 45: 12.5, 50: 15, 60: 20 };
  const position = props.value || focused ? -10 : value[height];

  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <Styled.Container
      disabled={props.disabled}
      style={props.containerStyles}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={props.containerClassName}
      $labelColor={props.labelColor ?? '#667085'}
    >
      <Styled.Label
        htmlFor={inputId}
        style={{ top: position }}
        value={Boolean(props.value) || focused}
        $labelColor={focused ? 'var(--primary)' : (props.labelColor ?? '#667085')}
      >
        {props.label}
      </Styled.Label>
      <Styled.Input
        id={inputId}
        type={props.type}
        style={{ height }}
        value={props.value}
        disabled={props.disabled}
        onChange={props.onChange}
        maxLength={props.maxLength}
        onBlur={() => setFocused(false)}
        onFocus={() => setFocused(true)}
      />
      <RenderConditional conditional={Boolean(hover && props?.onClick)}>
        <Styled.HistoryIcon onClick={props?.onClick}>
          <Icon name="history" height={18} width={18} color="--primary" />
        </Styled.HistoryIcon>
      </RenderConditional>
    </Styled.Container>
  );
}

export function GovernanceTextAreaField(props: GovernanceTextFieldProps) {
  const { height = 50 } = props;
  const [focused, setFocused] = useState(false);
  const [hover, setHover] = React.useState(false);

  const value = { 40: 10, 45: 12.5, 50: 15, 60: 20 };
  const position = props.value || focused ? -10 : value[height];

  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

  const styles = { height: `calc(120px - 40px)`, padding: '20px 0', overflow: 'hidden' };

  return (
    <Styled.Container
      disabled={props.disabled}
      style={props.containerStyles}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={props.containerClassName}
      $labelColor={props.labelColor ?? '#667085'}
    >
      <Styled.Label
        htmlFor={inputId}
        style={{ top: position }}
        value={Boolean(props.value) || focused}
        $labelColor={focused ? 'var(--primary)' : (props.labelColor ?? '#667085')}
      >
        {props.label}
      </Styled.Label>
      <Styled.Textarea
        id={inputId}
        value={props.value}
        disabled={props.disabled}
        onBlur={() => setFocused(false)}
        onFocus={() => setFocused(true)}
        style={props.value ? styles : { height }}
      />
      <RenderConditional conditional={Boolean(hover && props?.onClick)}>
        <Styled.HistoryIcon onClick={props?.onClick}>
          <Icon name="history" height={18} width={18} color="--primary" />
        </Styled.HistoryIcon>
      </RenderConditional>
    </Styled.Container>
  );
}
