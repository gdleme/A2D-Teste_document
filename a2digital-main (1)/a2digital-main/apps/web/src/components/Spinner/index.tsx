import type React from 'react';

import { Spinner } from './styles';

interface Props {
  className?: string;
  styles?: React.CSSProperties;
}
export function CustomSpinner({ className, styles }: Props) {
  return <Spinner className={className} style={styles} />;
}
