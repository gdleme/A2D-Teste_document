import type React from 'react';

interface RenderConditionalProps {
  conditional: boolean;
  children: React.ReactNode;
}

export function RenderConditional(props: RenderConditionalProps) {
  return props.conditional && props.children;
}
