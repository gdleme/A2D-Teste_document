import styled from 'styled-components';

type Color = {
  labelColor: string;
  borderColor: string;
};

export const Container = styled.p<{ color: Color }>((props) => ({
  display: 'flex',
  height: '5rem',
  padding: '0 1.6rem',
  borderRadius: '4px',
  position: 'relative',
  border: `1px solid ${props.color.borderColor || 'var(--primary)'} `
}));

export const Label = styled.label<{ color: Color; selected: boolean }>((props) => ({
  color: props.color.labelColor,
  position: 'absolute',
  left: '15px',
  padding: props.selected ? '0 5px' : 0,
  fontWeight: '400',
  lineHeight: '24px',
  pointerEvents: 'none',
  background: 'white',
  transition: '0.2s ease all',
  '-moz-transition': '0.2s ease all',
  '-webkit-transition': '0.2s ease all',
  top: props.selected ? '-1.4rem' : '1.5rem',
  fontSize: props.selected ? '1.4rem' : '1.6rem'
}));
