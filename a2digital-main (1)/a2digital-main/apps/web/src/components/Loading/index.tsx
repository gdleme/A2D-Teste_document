import type React from 'react';
import './loading.css';

interface LoadingProps {
  styles?: React.CSSProperties;
}

export function Loading({ styles }: LoadingProps) {
  return (
    <div className="loading-container" style={styles}>
      <div className="spinner" role="status" aria-label="Carregando..." />
      <p className="title">Carregando...</p>
    </div>
  );
}
