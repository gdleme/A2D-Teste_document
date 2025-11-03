import type React from 'react';
import * as Styled from './styles';

interface GovernanceIncludeInputsProps {
  className?: string;
  children: React.ReactNode;
  styles?: React.CSSProperties;
}
export function GovernanceIncludeInputs({
  styles,
  className,
  children
}: GovernanceIncludeInputsProps) {
  return (
    <Styled.Container style={styles} className={className}>
      {children}
    </Styled.Container>
  );
}
